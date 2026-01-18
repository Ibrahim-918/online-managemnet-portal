class EnrollmentModule:
    def __init__(self):
        self.enrollments = []

    def enroll_student(self, user_email, course_id, course_module_instance):
        # 1. INTEGRATION: Check if course actually exists in CourseModule
        course = course_module_instance.get_course_by_id(course_id)
        if not course:
            return {"status": "error", "message": "Course not found"}

        # 2. Check for duplicate enrollment
        for enrollment in self.enrollments:
            if enrollment["user"] == user_email and enrollment["course_id"] == course_id:
                return {"status": "error", "message": "Already enrolled"}

        # 3. Success
        self.enrollments.append({"user": user_email, "course_id": course_id})
        return {"status": "success", "message": "Enrolled successfully"}