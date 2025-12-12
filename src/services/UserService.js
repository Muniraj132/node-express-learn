import User from '../models/User.js';


export default {
    index() {
        return User.find();
    },
    create(data) {
        const user = new User(data);
        user.save();
    },
    update(data, id) {
      User.findByIdAndUpdate(
            id,
            data,
            { new: true }
        );
    }
}
