import express from 'express';
import { getUsers, createUser, getUserById, updateUser, deleteUser } from '../controllers/userController.js';

const router = express.Router();

router.route('/')
        .get(getUsers)
        .post(createUser)

// router.get("/", getUsers);
// router.post("/", createUser);

// router.get("/:id", getUserById);
// router.put("/:id", updateUser);
// router.delete("/:id", deleteUser);

router.route('/:id')
        .get(getUserById)
        .put(updateUser)
        .delete(deleteUser)

export default router;