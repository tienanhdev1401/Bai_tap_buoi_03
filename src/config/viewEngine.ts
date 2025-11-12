import express, { Application } from 'express';

const configViewEngine = (app: Application): void => {
  app.set('view engine', 'ejs');
  app.set('views', './src/views');
  app.use(express.static('./src/public'));
};

export default configViewEngine;
