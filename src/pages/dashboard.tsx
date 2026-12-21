import { useEffect, useState } from 'react';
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

function DashboardPage() {
  const { logout } = useAuth();
  const [goals, setGoals] = useState<Goal | null>(null);

  const fetchGoals = async () => {
    try {
      const data = await goalService();
      setGoals(data ?? null);
    } catch (err) {
      const apiErr = err as ApiError;
      console.error('Gagal mengambil data goals:', apiErr);
      if (apiErr.status === 401) {
        logout();
      }
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchGoals();
  }, []);

  // Gabungkan data dummy agar field layout lain tetap ada, lalu timpa present_amount & target_amount dari API
  const goalData = {
    ...dummyGoals,
    present_amount: goals?.present_amount ?? dummyGoals.presentAmount,
    target_amount: goals?.target_amount ?? dummyGoals.targetAmount,
  };

  return (
    <MainLayout>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-12 lg:col-span-4">
          <CardBalance data={balances} />
        </div>
        <div className="md:col-span-12 lg:col-span-4">
          <CardGoal data={goalData} />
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
    </MainLayout>
  );
}

export default DashboardPage;
