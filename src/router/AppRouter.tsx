import { Routes, Route, Navigate } from 'react-router-dom';
import { ListPage } from '../pages/List/ListPage';
import { ItemPage } from '../pages/Item/ItemPage';
import { StatsPage } from '../pages/Stats/StatsPage';
import { MainLayout } from '../components/layout/MainLayout';

export const AppRouter = () => {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/list" replace />} />
        <Route path="/list" element={<ListPage />} />
        <Route path="/item/:id" element={<ItemPage />} />
        <Route path="/stats" element={<StatsPage />} />
        {/* на будущее: 404 */}
        <Route path="*" element={<div>Страница не найдена</div>} />
      </Routes>
    </MainLayout>
  );
};
