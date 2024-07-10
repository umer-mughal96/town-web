import { Switch, Route, Redirect } from "react-router-dom";
import Home from "./pages/Home";
import Com from "./pages/Com/index";
import Billing from "./pages/Billing";
import Rtl from "./pages/Rtl";
import Profile from "./pages/Profile";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Main from "./components/layout/Main";
import "antd/dist/antd.css";
import "./assets/styles/main.css";
import "./assets/styles/responsive.css";
import { useDispatch, useSelector } from "react-redux";
import { StorageHelper } from "./helpers/storage";
import { setUser } from "./store/actions/users.actions";
import { AuthApi } from "./apis";
import { getAccount } from "./store/selectors/auth.selector";
import { ACCESS_TOKEN_KEY } from "./constants/config";
import {
  useHistory,
  useLocation,
} from "react-router-dom/cjs/react-router-dom.min";
import { ROUTES } from "./constants/route";
import { useEffect, useState } from "react";
import ComEdit from "./pages/Com/Edit";
import { message } from "antd";
import CreateNewNdc from "./pages/Com/New";
import ComDetail from "./pages/Com/Detail";

function App() {
  const user = useSelector(getAccount);
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const [messageApi, contextHolder] = message.useMessage();

  const dispatch = useDispatch();
  const history = useHistory();

  const token = StorageHelper.getItem(ACCESS_TOKEN_KEY);

  const checkAuth = () => {
    if (!user && token) {
      setLoading(true);

      AuthApi.me()
        .then((res) => {
          if (res) {
            dispatch(setUser(res));
            setLoading(false);
            if (location.pathname == "/") {
              // history.push("/dashboard");
            }
          }
        })
        .catch((err) => {
          history.push(ROUTES.AUTH.SIGN_IN);
          setLoading(false);
          // history.push("/sign-in");
        });
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <div className="App">
      {contextHolder}
      {!loading && (
        <Switch>
          {!user ? (
            <>
              <Route path="/sign-up" exact component={SignUp} />
              <Route path="/sign-in" exact component={SignIn} />
              <Route
                render={() => <Redirect to={{ pathname: "/sign-in" }} />}
              />
            </>
          ) : (
            <Main>
              <Route exact path="/dashboard" component={Home} />
              <Route exact path={ROUTES.COM.LIST} component={Com} />
              <Route exact path="/billing" component={Billing} />
              <Route exact path="/rtl" component={Rtl} />
              <Route exact path="/profile" component={Profile} />
              <Route exact path={ROUTES.COM.EDIT} component={ComEdit} />
              <Route exact path={ROUTES.COM.DETAIL} component={ComDetail} />
              <Route exact path={ROUTES.COM.NEW} component={CreateNewNdc} />
              <Route
                render={() => <Redirect to={{ pathname: "/dashboard" }} />}
              />
            </Main>
          )}
        </Switch>
      )}
    </div>
  );
}

export default App;
