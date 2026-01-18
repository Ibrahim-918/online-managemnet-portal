import unittest
from auth_module import AuthModule
from course_module import CourseModule
from enrollment_module import EnrollmentModule

class TestEduPortalIntegration(unittest.TestCase):

    def setUp(self):
        # Initialize all modules before each test
        self.auth = AuthModule()
        self.course = CourseModule()
        self.enrollment = EnrollmentModule()

    # --- HAPPY PATHS (Success Scenarios) ---

    def test_full_student_flow_success(self):
        # 1. Register User
        self.auth.register("ibrahim@test.com", "pass123", "Student")
        login_res = self.auth.login("ibrahim@test.com", "pass123")
        self.assertEqual(login_res["status"], "success")

        # 2. Create Course (Teacher Action)
        course_res = self.course.create_course("Software Engineering", "Sir Ali")
        course_id = course_res["course"]["id"]
        self.assertEqual(course_res["status"], "success")

        # 3. Enroll (Integration Action)
        enroll_res = self.enrollment.enroll_student("ibrahim@test.com", course_id, self.course)
        self.assertEqual(enroll_res["status"], "success")
        self.assertEqual(enroll_res["message"], "Enrolled successfully")


    # --- ERROR PATHS (These fix your missing coverage) ---

    def test_auth_errors(self):
        # 1. Test Duplicate Registration (Hits auth_module Line 6)
        self.auth.register("duplicate@test.com", "123", "Student")
        res_dup = self.auth.register("duplicate@test.com", "123", "Student")
        self.assertEqual(res_dup["status"], "error")
        self.assertEqual(res_dup["message"], "User exists")

        # 2. Test Missing Details (Hits auth_module Line 8)
        res_miss = self.auth.register("", "", "Student")
        self.assertEqual(res_miss["status"], "error")

        # 3. Test Login: User Not Found (Hits auth_module Line 14)
        res_no_user = self.auth.login("ghost@test.com", "123")
        self.assertEqual(res_no_user["status"], "error")
        self.assertEqual(res_no_user["message"], "User not found")

        # 4. Test Login: Wrong Password (Hits auth_module Line 16)
        self.auth.register("wrongpass@test.com", "correct", "Student")
        res_wrong = self.auth.login("wrongpass@test.com", "wrong")
        self.assertEqual(res_wrong["status"], "error")
        self.assertEqual(res_wrong["message"], "Invalid credentials")

    def test_enrollment_errors(self):
        # Setup: Create User & Course
        self.auth.register("student@test.com", "123", "Student")
        course_res = self.course.create_course("Math 101", "Sir")
        c_id = course_res["course"]["id"]

        # 1. Enroll Once (Success)
        self.enrollment.enroll_student("student@test.com", c_id, self.course)

        # 2. Test Duplicate Enrollment (Hits enrollment_module Line 13)
        res_dup = self.enrollment.enroll_student("student@test.com", c_id, self.course)
        self.assertEqual(res_dup["status"], "error")
        self.assertEqual(res_dup["message"], "Already enrolled")

        # 3. Test Invalid Course (Hits enrollment_module Line 9)
        res_invalid = self.enrollment.enroll_student("student@test.com", 9999, self.course)
        self.assertEqual(res_invalid["status"], "error")

    def test_course_errors(self):
        # Test Missing Details for Course
        res = self.course.create_course("", "")
        self.assertEqual(res["status"], "error")

if __name__ == '__main__':
    unittest.main()