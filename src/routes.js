import React from "react";
import { Route } from 'react-router-dom';

import ArticleList from './containers/ArticleListView';
import ArticleDetail from "./containers/ArticleDetailView";

const BaseRouter = () => (
    <div>
        <Route exact path ='/' Component={ArticleList} />
        <Route exact path ='/:articleID' Component={ArticleDetail} />
    </div>
);

export default BaseRouter;