import { Route } from 'react-router-dom';
import ArticleList from './containers/ArticleListView';
import ArticleDetail from "./containers/ArticleDetailView";
import Login from './containers/Login';

const BaseRouter = () => (
    <div>
        <Route exact path ='/' Component={ArticleList} />
        <Route exact path ='/:articleID/' Component={ArticleDetail} />
        <Route exact path ='/login/' Component={Login} />
    </div>
);

export default BaseRouter;