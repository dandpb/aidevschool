"""Offline acceptance tests. All keys are disposable fixtures."""
import copy
import subprocess
import tempfile
import unittest
from pathlib import Path

from github_review import Refused, decide


class ReviewTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        tmp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(tmp.cleanup)
        cls.key = str(Path(tmp.name) / "review")
        subprocess.run(["ssh-keygen", "-q", "-t", "ed25519", "-N", "", "-f", cls.key], check=True)
        cls.public = " ".join(Path(cls.key + ".pub").read_text().split()[:2])

    def setUp(self):
        self.sha = "a" * 40
        self.base = "b" * 40
        self.when = "2027-01-01T09:30:00Z"
        self.later = "2027-01-01T09:31:00Z"
        self.pr = {"number": 8, "state": "open", "draft": False, "user": {"id": 10},
                   "head": {"sha": self.sha}, "base": {"ref": "main", "sha": self.base}}
        self.native = {"id": 33, "user": {"id": 11, "login": "other", "type": "User"},
                       "state": "APPROVED", "commit_id": self.sha, "submitted_at": self.when}
        self.keys = {"peer": {"prs": [8], "key": self.public}}
        self.receipt = {"id": 42, "created_at": self.when, "updated_at": self.later}
        self.text = (f"Countersign: GH-8 verdict 42 head={self.sha}\nReview: aidevschool/v1\n"
                     f"Repository: owner/project\nBase: {self.base}\nAuthor: 10\nReviewer: peer\n"
                     f"Created: {self.when}\nDecision: APPROVE\n\nVerified changes and tests.\n")
        self.receipt["body"] = self.sign(self.text)

    def sign(self, text):
        p = subprocess.run(["ssh-keygen", "-Y", "sign", "-f", self.key, "-n", "aidevschool-review-v1"],
                           input=text, capture_output=True, text=True, check=True)
        return text + p.stdout

    def check(self, reviews=(), comments=(), events=(), prior=(), write=True):
        return decide("owner/project", self.pr, reviews, comments, events, self.keys,
                      lambda user: write, prior)

    def test_no_approval(self):
        with self.assertRaises(Refused):
            self.check()

    def test_native_trust_and_identity(self):
        self.assertIn("verdict 33", self.check([self.native])[0])
        for change in ({"user": {"id": 10}}, {"commit_id": self.base}, {"state": "DISMISSED"},
                       {"state": "COMMENTED"}, {"user": {"id": 11, "type": "Bot"}}):
            with self.subTest(change=change), self.assertRaises(Refused):
                self.check([self.native | change])
        with self.assertRaises(Refused):
            self.check([self.native], write=False)

    def test_agent_and_scope(self):
        self.assertEqual(self.check(comments=[self.receipt])[0], self.text.splitlines()[0])
        self.keys["peer"]["prs"] = [9]
        with self.assertRaises(Refused):
            self.check(comments=[self.receipt])
        self.keys = {}
        with self.assertRaises(Refused):
            self.check(comments=[self.receipt])

    def test_signed_fields(self):
        for old, new in (("GH-8", "GH-9"), ("42", "43"), ("owner/project", "fork/project"),
                         (self.base, "c" * 40), (self.sha, "c" * 40), ("Author: 10", "Author: 11"),
                         (self.when, self.later), ("APPROVE", "REJECT"), ("peer", "other")):
            with self.subTest(field=old), self.assertRaises(Refused):
                self.check(comments=[self.receipt | {"body": self.sign(self.text.replace(old, new))}])

    def test_tamper_replay_and_edit_window(self):
        for change in ({"id": 99}, {"body": self.text}, {"updated_at": "2027-01-01T10:00:00Z"},
                       {"body": self.receipt["body"].replace("Verified", "Changed")}):
            with self.subTest(change=change), self.assertRaises(Refused):
                self.check(comments=[self.receipt | change])

    def test_revocation_reopen_and_changes_requested(self):
        for marker in ("VOID", "HELD", "Countersign: forged"):
            with self.subTest(marker=marker), self.assertRaises(Refused):
                self.check(comments=[self.receipt, {"created_at": self.later, "updated_at": self.later,
                                                    "id": 90, "body": marker}])
        for event in ("reopened", "head_ref_force_pushed", "review_dismissed"):
            with self.subTest(event=event), self.assertRaises(Refused):
                self.check(comments=[self.receipt], events=[{"event": event, "created_at": self.later}])
        with self.assertRaises(Refused):
            self.check([self.native | {"state": "CHANGES_REQUESTED", "submitted_at": self.later}],
                       [self.receipt])

    def test_deletion_and_prior_history(self):
        old = self.text.splitlines()[0]
        self.check(comments=[self.receipt], prior=[old])
        with self.assertRaises(Refused):
            self.check([self.native], prior=[old])

    def test_native_supersession(self):
        request = self.native | {"state": "CHANGES_REQUESTED"}
        approval = self.native | {"id": 44, "submitted_at": self.later}
        self.check([approval, request])
        with self.assertRaises(Refused):
            self.check([self.native | {"body": "HELD"}])

    def test_closed_or_draft(self):
        for change in ({"state": "closed"}, {"draft": True}, {"base": {"ref": "other"}}):
            with self.subTest(change=change), self.assertRaises(Refused):
                self.pr.update(copy.deepcopy(change))
                self.check([self.native])
            self.pr.update(state="open", draft=False)


if __name__ == "__main__":
    unittest.main()
