import { Routes, Route } from 'react-router-dom';

import { Home } from './_root/pages';
import AuthLayout from './_auth/AuthLayout';
import RootLayout from './_root/RootLayout';
import Admin from '@/components/shared/b';
import AssetMain from '@/components/shared/AssetMain';
import ProdMain from '@/components/shared/ProdMain';
import Prod from './_auth/forms/Prod';
import MtndMain from '@/components/shared/MtndMain';
import Mtnd from './_auth/forms/Mtnd';
import TalkMain from '@/components/shared/TalkMain';
import Talk from './_auth/forms/Talk';
import VisitorInMain from '@/components/shared/VisitorMain';
import VisitorIn from './_auth/forms/Visitor';
import VisitorOutMain from '@/components/shared/VisitorOutMain';
import VisitorOut from './_auth/forms/VisitorOut';
import StatMain from '@/components/shared/StatMain';
import Stat from './_auth/forms/Stat';
import DefectGraph from '@/components/dashboard/DefectGraph';
import DefectReport from '@/components/dashboard/DefectReport';
import MyPlantMain from '@/components/shared/MyPlantMain';
import MyPlant from '@/components/dashboard/MyPlant';
import VisitorIn14Days from '@/components/dashboard/VisitorIn14Days';

import './globals.css';

const App = () => {
  return (
    <main className="flex">
      <Routes>
        {/* public routes */}
        <Route element={<AuthLayout />}>
          {/* <Route path="/Main" element={<Main />} /> */}
          <Route path="/b" element={<Admin />} />
          <Route path="/Asset" element={<AssetMain />} />
          <Route path="/Prod" element={<ProdMain />} />
          <Route path="/Prod/:id" element={<Prod />} />
          <Route path="/Mtnd" element={<MtndMain />} />
          <Route path="/Mtnd/:id" element={<Mtnd />} />
          <Route path="/Talk" element={<TalkMain />} />
          <Route path="/Talk/:id" element={<Talk />} />
          <Route path="/VisitorIn" element={<VisitorInMain />} />
          <Route path="/VisitorIn/:id" element={<VisitorIn />} />
          <Route path="/VisitorOut" element={<VisitorOutMain />} />
          <Route path="/VisitorOut/:id" element={<VisitorOut />} />
          <Route path="/Stat" element={<StatMain />} />
          <Route path="/Stat/:id" element={<Stat />} />
          <Route path="/SafetyStat/:id" element={<Stat />} />
          <Route path="/MyPlant" element={<MyPlantMain />} />
          <Route path="/MyPlant/:id" element={<MyPlant />} />
          <Route path="/DefectGraph" element={<DefectGraph />} />
          <Route path="/DefectReport" element={<DefectReport />} />
          <Route path="/VisitorIn14Days" element={<VisitorIn14Days />} />
        </Route>

        {/* private routes */}
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </main>
  );
};

export default App;
