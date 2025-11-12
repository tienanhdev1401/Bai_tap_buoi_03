import { Router, Application, Request, Response } from 'express';
import {
  getHomePage,
  getAboutPage,
  getCRUD,
  postCRUD,
  getFindAllCrud,
  getEditCRUD,
  putCRUD,
  deleteCRUD,
} from '../controllers/homeController';

const router = Router();

const initWebRoutes = (app: Application): void => {
  router.get('/', (req: Request, res: Response) => {
    res.send('Trần Phan Tiến Anh');
  });

  router.get('/home', getHomePage);
  router.get('/about', getAboutPage);
  router.get('/crud', getCRUD);
  router.post('/post-crud', postCRUD);
  router.get('/get-crud', getFindAllCrud);
  router.get('/edit-crud', getEditCRUD);
  router.post('/put-crud', putCRUD);
  router.get('/delete-crud', deleteCRUD);

  app.use('/', router);
};

export default initWebRoutes;
