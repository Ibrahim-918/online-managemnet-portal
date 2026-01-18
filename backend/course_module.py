class CourseModule:
    def __init__(self):
        self.courses = [] # Simulating a Database

    def create_course(self, title, teacher):
        if not title or not teacher:
            return {"status": "error", "message": "Missing details"}
        
        new_course = {
            "id": len(self.courses) + 1,
            "title": title,
            "teacher": teacher
        }
        self.courses.append(new_course)
        return {"status": "success", "course": new_course}

    def get_course_by_id(self, course_id):
        for course in self.courses:
            if course["id"] == course_id:
                return course
        return None