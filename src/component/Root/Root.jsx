import { Outlet, useNavigation } from 'react-router';
import Header from '../header/Header';
import Footer from '../footer/Footer';
import Sidebar from '../sidebar/Sidebar';
import './Sidebar.css'
const Root = () => {
      const navigation = useNavigation();
      const isNavigating = Boolean(navigation.location);
      return (
            <div>
                  <Header />
                  <div className='root-main'>
                        <div>
                              <Sidebar />
                        </div>
                        {
                              isNavigating && <span>Loading...</span>
                        }
                        <Outlet />
                  </div>
                  <Footer />
            </div>
      );
};

export default Root;