const users = [];

class User {
    constructor(name, email) {
        this.id = Date.now().toString();
        this.name = name;
        this.email = email;
        this.createdAt = new Date();
    }

    static findAll() {
        return users;
    }

    static findById(id) {
        return users.find(user => user.id === id);
    }

    static findByEmail(email) {
        return users.find(user => user.email === email);
    }

    static create(userData) {
        // Check if user already exists
        if (this.findByEmail(userData.email)) {
            throw new Error('User with this email already exists');
        }
        
        const user = new User(userData.name, userData.email);
        users.push(user);
        return user;
    }
}

module.exports = User;