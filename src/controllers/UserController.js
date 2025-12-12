import userServices from '../services/UserService.js';


export default {
    async index(req, res) {
        const users = await userServices.index();
        return res.json(users);
    },
    async store(req, res) {
        const user = await userServices.create(req.body, {new: true});
        return res.json(user);
    },
    async update(req, res) {
        const id = req.params.id;
        if (!id || !req.body) {
            return res.status(400).json({error: 'Missing required fields'});
        }
        const user = await userServices.update(req.body, id, {new: true});
        return res.json(user);
    }
}