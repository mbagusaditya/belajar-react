import { useEffect, useState } from 'react';
import type { AlertColor } from '@mui/material/Alert';
import AppSnackbar from '../components/Elements/AppSnackbar';
import MainLayout from '../components/Layouts/MainLayout';
import CardBalance from '../components/Fragments/CardBalance';
import CardGoal from '../components/Fragments/CardGoal';
import CardStatistic from '../components/Fragments/CardStatistic';
import CardUpcomingBill from '../components/Fragments/CardUpcomingBill';
import CardRecentTransaction from '../components/Fragments/CardRecentTransaction';
import CardExpenseBreakdown from '../components/Fragments/CardExpenseBreakdown';
import { useAuth } from '../context/authContext';
import { goalService, type Goal } from '../services/dataService';
import type { ApiError } from '../services/authService';
import {
  transactions,
  bills,
  expensesBreakdowns,
  balances,
  goals as dummyGoals,
  expensesStatistics,
} from '../data';

interface SnackbarState {
  open: boolean;
  message: string;
  severity: AlertColor;
}

function DashboardPage() {
  const { logout } = useAuth();
  const [goals, setGoals] = useState<Goal | null>(null);
  const [isLoadingGoals, setIsLoadingGoals] = useState(true);
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: '',
    severity: 'success',
  });

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  useEffect(() => {
    let active = true;

    const loadGoals = async () => {
      try {
        const data = await goalService();
        if (!active) return;
        setGoals(data ?? null);
      } catch (err) {
        if (!active) return;
        const apiErr = err as ApiError;
        const message = apiErr.msg ?? 'Gagal mengambil data goals.';
        console.error('Gagal mengambil data goals:', apiErr);
        setSnackbar({
          open: true,
          message,
          severity: 'error',
        });
        if (apiErr.status === 401) {
          logout();
        }
      } finally {
        if (active) {
          setIsLoadingGoals(false);
        }
      }
    };

    void loadGoals();

    return () => {
      active = false;
    };
  }, [logout]);

  // Gabungkan data dummy agar field layout lain tetap ada, lalu timpa present_amount & target_amount dari API
  const goalData = {
    ...dummyGoals,
    presentAmount: goals?.present_amount ?? dummyGoals.presentAmount,
    targetAmount: goals?.target_amount ?? dummyGoals.targetAmount,
  };

  return (
    <MainLayout>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-12 lg:col-span-4">
          <CardBalance data={balances} />
        </div>
        <div className="md:col-span-12 lg:col-span-4">
          <CardGoal data={goalData} isLoading={isLoadingGoals} />
        </div>
        <div className="md:col-span-12 lg:col-span-4">
          <CardUpcomingBill data={bills} />
        </div>
        <div className="md:col-span-5 lg:col-span-4 lg:row-span-2">
          <CardRecentTransaction data={transactions} />
        </div>
        <div className="md:col-span-7 lg:col-span-8">
          <CardStatistic data={expensesStatistics} />
        </div>
        <div className="md:col-span-12 lg:col-span-8">
          <CardExpenseBreakdown data={expensesBreakdowns} />
        </div>
      </div>

      <AppSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleCloseSnackbar}
      />
    </MainLayout>
  );
}

export default DashboardPage;
