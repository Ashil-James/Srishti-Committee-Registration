import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Committees from '../pages/Committees';
import CommitteeDetailsPage from '../pages/CommitteeDetailsPage';
import Apply from '../pages/Apply';
import Success from '../pages/Success';
import FAQ from '../pages/FAQ';
import Admin from '../pages/Admin';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/committees" element={<Committees />} />
        <Route path="/committees/:id" element={<CommitteeDetailsPage />} />
        <Route path="/apply/:committeeId" element={<Apply />} />
        <Route path="/success" element={<Success />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
