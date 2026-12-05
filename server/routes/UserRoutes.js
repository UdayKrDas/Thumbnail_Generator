import express from 'express';
import { getThumbnailbyID, getUsersThumbnails } from '../controllers/UserController.js';

const UserRouter = express.Router();

UserRouter.get('/thumbnails', getUsersThumbnails)
UserRouter.get('/thumbnail/:id', getThumbnailbyID)

export default UserRouter;