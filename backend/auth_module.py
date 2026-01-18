class AuthModule:
    def __init__(self):
        self.users = {} # Simulating a Database

    def register(self, email, password, role):
        if email in self.users:
            return {"status": "error", "message": "User exists"}
        if not email or not password:
            return {"status": "error", "message": "Missing details"}
        
        self.users[email] = {"password": password, "role": role}
        return {"status": "success", "message": "User created"}

    def login(self, email, password):
        if email not in self.users:
            return {"status": "error", "message": "User not found"}
        if self.users[email]["password"] != password:
            return {"status": "error", "message": "Invalid credentials"}
        return {"status": "success", "role": self.users[email]["role"]}