import { Card } from './ui/card';
import { Button } from './ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  Settings, 
  Search, 
  Bell,
  DollarSign,
  TrendingUp,
  Package,
  UserPlus,
  ChevronLeft,
  ChevronRight,
  Activity,
  ShoppingCart
} from './icons';
import { useState } from 'react';
import { EnhancedLineChart, EnhancedBarChart, EnhancedPieChart, RadialProgress } from './EnhancedCharts';
import { motion, AnimatePresence } from 'motion/react';

const revenueData = [
  { month: 'Jan', revenue: 4500 },
  { month: 'Feb', revenue: 5200 },
  { month: 'Mar', revenue: 4800 },
  { month: 'Apr', revenue: 6100 },
  { month: 'May', revenue: 7200 },
  { month: 'Jun', revenue: 8500 },
];

const salesData = [
  { category: 'Books', sales: 245 },
  { category: 'Gadgets', sales: 189 },
  { category: 'Clothes', sales: 156 },
  { category: 'Tickets', sales: 98 },
  { category: 'Tutoring', sales: 134 },
];

const categoryDistribution = [
  { label: 'Books', value: 245, color: '#3b82f6' },
  { label: 'Gadgets', value: 189, color: '#06b6d4' },
  { label: 'Clothes', value: 156, color: '#8b5cf6' },
  { label: 'Tickets', value: 98, color: '#10b981' },
  { label: 'Tutoring', value: 134, color: '#f59e0b' },
];

const userData = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah.j@university.edu', itemsSold: 12, totalSpent: 450, status: 'Active' },
  { id: 2, name: 'Mike Chen', email: 'mike.c@university.edu', itemsSold: 8, totalSpent: 780, status: 'Active' },
  { id: 3, name: 'Emily Davis', email: 'emily.d@university.edu', itemsSold: 15, totalSpent: 920, status: 'Active' },
  { id: 4, name: 'James Wilson', email: 'james.w@university.edu', itemsSold: 6, totalSpent: 340, status: 'Inactive' },
  { id: 5, name: 'Lisa Anderson', email: 'lisa.a@university.edu', itemsSold: 11, totalSpent: 675, status: 'Active' },
];

const statsCards = [
  { 
    icon: DollarSign, 
    label: 'Total Revenue', 
    value: '$48,574', 
    change: '+12.5%', 
    positive: true,
    color: '#3b82f6',
    bgColor: 'bg-[#3b82f6]/20'
  },
  { 
    icon: TrendingUp, 
    label: 'Total Sales', 
    value: '1,247', 
    change: '+8.3%', 
    positive: true,
    color: '#06b6d4',
    bgColor: 'bg-[#06b6d4]/20'
  },
  { 
    icon: Package, 
    label: 'Active Listings', 
    value: '856', 
    change: '+5.2%', 
    positive: true,
    color: '#8b5cf6',
    bgColor: 'bg-[#8b5cf6]/20'
  },
  { 
    icon: UserPlus, 
    label: 'New Users', 
    value: '324', 
    change: '+18.7%', 
    positive: true,
    color: '#10b981',
    bgColor: 'bg-[#10b981]/20'
  },
];

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'users', icon: Users, label: 'Users' },
    { id: 'products', icon: ShoppingBag, label: 'Products' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#151b2e] to-[#1e293b] pt-16">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <motion.aside 
          className="h-full bg-[#0a0e1a] border-r border-[#1e293b] p-4 relative flex flex-col"
          initial={false}
          animate={{ width: sidebarCollapsed ? 70 : 220 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {/* Toggle Button */}
          <motion.button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="absolute -right-3 top-20 bg-[#3b82f6] text-white p-1 rounded-full shadow-lg hover:bg-[#2563eb] transition-colors z-10"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </motion.button>

          <AnimatePresence mode="wait">
            {!sidebarCollapsed && (
              <motion.div 
                className="mb-6 mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="text-white text-lg mb-1">Admin Panel</h2>
                <p className="text-xs text-[#64748b]">UNIMART Dashboard</p>
              </motion.div>
            )}
          </AnimatePresence>
          
          <nav className="space-y-2 flex-1">
            {menuItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] text-white shadow-lg shadow-[#3b82f6]/30'
                    : 'text-[#cbd5e1] hover:bg-[#151b2e]'
                }`}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <item.icon size={16} />
                <AnimatePresence mode="wait">
                  {!sidebarCollapsed && (
                    <motion.span
                      className="text-sm"
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            ))}
          </nav>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 max-w-[1800px] mx-auto">
            {/* Header */}
            <motion.div 
              className="flex items-center justify-between mb-5"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <h1 className="text-white text-2xl mb-1">Welcome back, Admin</h1>
                <p className="text-[#64748b] text-sm">Here's what's happening with UNIMART today</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Input 
                    placeholder="Search..." 
                    className="px-3 py-1.5 text-sm bg-[#0a0e1a] border-[#1e293b] text-white w-48 rounded-lg focus:border-[#3b82f6] transition-colors"
                  />
                </div>
                <motion.button 
                  className="p-2 rounded-lg bg-[#0a0e1a] border border-[#1e293b] text-[#cbd5e1] hover:bg-[#151b2e] transition-all relative"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Bell size={14} />
                  <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[#ef4444] rounded-full animate-pulse"></span>
                </motion.button>
                <Avatar className="w-8 h-8 border-2 border-[#3b82f6] cursor-pointer hover:border-[#06b6d4] transition-colors">
                  <AvatarFallback className="bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] text-white text-xs">AD</AvatarFallback>
                </Avatar>
              </div>
            </motion.div>

            {activeTab === 'dashboard' && (
              <>
            {/* Stats Cards - Compact */}
            <div className="grid grid-cols-4 gap-6 mb-8">
              {statsCards.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-5 border-none shadow-xl rounded-2xl bg-[#0f172a]/50 backdrop-blur-md border border-[#1e293b] hover:border-[#3b82f6]/50 transition-all duration-300 group cursor-pointer relative overflow-hidden">
                    
                    <div className="flex items-center justify-between mb-4 relative z-10">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.bgColor.replace('bg-', 'from-').replace('/20', '/20')} to-transparent border border-white/5`}>
                        <stat.icon style={{ color: stat.color }} size={20} />
                      </div>
                      <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${stat.positive ? 'bg-[#10b981]/10 text-[#10b981]' : 'bg-[#ef4444]/10 text-[#ef4444]'}`}>
                        {stat.positive ? <TrendingUp size={12} /> : <TrendingUp size={12} className="rotate-180" />}
                        {stat.change}
                      </span>
                    </div>
                    
                    <div className="relative z-10">
                      <h3 className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider mb-1">{stat.label}</h3>
                      <p className="text-white text-2xl font-bold tracking-tight">{stat.value}</p>
                    </div>
                    
                    {/* Progress bar at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1e293b]">
                        <motion.div 
                          className="h-full" 
                          style={{ backgroundColor: stat.color }}
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                        />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Charts Grid - All in one viewport */}
            <div className="grid grid-cols-12 gap-4 mb-5">
              {/* Revenue Chart - Larger */}
              <motion.div
                className="col-span-5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="p-4 border-none shadow-lg rounded-xl bg-[#0a0e1a] border border-[#1e293b] hover:shadow-xl hover:shadow-[#3b82f6]/10 transition-all duration-300 h-full">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-white text-sm">Revenue Growth</h3>
                  </div>
                  <EnhancedLineChart data={revenueData} />
                </Card>
              </motion.div>

              {/* Bar Chart */}
              <motion.div
                className="col-span-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <Card className="p-4 border-none shadow-lg rounded-xl bg-[#0a0e1a] border border-[#1e293b] hover:shadow-xl hover:shadow-[#06b6d4]/10 transition-all duration-300 h-full">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-white text-sm">Sales by Category</h3>
                  </div>
                  <EnhancedBarChart data={salesData} />
                </Card>
              </motion.div>
              
              {/* Radial Progress */}
              <motion.div
                className="col-span-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="p-4 border-none shadow-lg rounded-xl bg-[#0a0e1a] border border-[#1e293b] hover:shadow-xl hover:shadow-[#10b981]/10 transition-all duration-300 h-full flex flex-col items-center justify-center">
                  <h3 className="text-white text-sm mb-3">Monthly Goal</h3>
                  <RadialProgress value={11200} max={15000} label="Target Progress" color="#10b981" />
                  <div className="mt-2 text-center">
                    <p className="text-xs text-[#64748b]">$3,800 remaining</p>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Pie Chart + User Table Row */}
            <div className="grid grid-cols-12 gap-4">
              {/* Pie Chart */}
              <motion.div
                className="col-span-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                <Card className="p-4 border-none shadow-lg rounded-xl bg-[#0a0e1a] border border-[#1e293b] hover:shadow-xl hover:shadow-[#8b5cf6]/10 transition-all duration-300 h-full">
                  <h3 className="text-white text-sm mb-3">Category Distribution</h3>
                  <EnhancedPieChart data={categoryDistribution} />
                </Card>
              </motion.div>

              {/* User Table */}
              <motion.div
                className="col-span-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="border-none shadow-lg rounded-xl overflow-hidden bg-[#0a0e1a] border border-[#1e293b] hover:shadow-xl hover:shadow-[#3b82f6]/10 transition-all duration-300 h-full">
                  <div className="p-6 border-b border-[#1e293b] flex items-center justify-between bg-[#0f172a]/50">
                    <div>
                      <h3 className="text-white font-semibold">Recent Users</h3>
                      <p className="text-[#64748b] text-xs mt-1">Manage latest user registrations</p>
                    </div>
                    <Button variant="outline" size="sm" className="text-xs border-[#1e293b] text-[#cbd5e1] hover:bg-[#1e293b] hover:text-white">
                      View All
                    </Button>
                  </div>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#0f172a]/80 hover:bg-[#0f172a]/80 border-[#1e293b]">
                          <TableHead className="text-[#94a3b8] text-xs font-semibold py-4 pl-6">User</TableHead>
                          <TableHead className="text-[#94a3b8] text-xs font-semibold py-4">Status</TableHead>
                          <TableHead className="text-[#94a3b8] text-xs font-semibold py-4 text-right">Items Sold</TableHead>
                          <TableHead className="text-[#94a3b8] text-xs font-semibold py-4 text-right pr-6">Total Spent</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {userData.map((user) => (
                          <TableRow 
                            key={user.id} 
                            className="hover:bg-[#1e293b]/50 border-[#1e293b] transition-colors group cursor-pointer"
                          >
                            <TableCell className="py-3 pl-6">
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8 ring-2 ring-transparent group-hover:ring-[#3b82f6] transition-all">
                                  <AvatarFallback className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] text-[#cbd5e1] text-[10px] font-bold">
                                    {user.name.split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="text-white text-sm font-medium group-hover:text-[#3b82f6] transition-colors">{user.name}</p>
                                  <p className="text-[#64748b] text-xs">{user.email}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="py-3">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                                user.status === 'Active' 
                                  ? 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20' 
                                  : 'bg-[#64748b]/10 text-[#64748b] border-[#64748b]/20'
                              }`}>
                                <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                                  user.status === 'Active' ? 'bg-[#10b981]' : 'bg-[#64748b]'
                                }`}></span>
                                {user.status}
                              </span>
                            </TableCell>
                            <TableCell className="text-white text-sm py-3 text-right">{user.itemsSold}</TableCell>
                            <TableCell className="text-white text-sm font-bold py-3 text-right pr-6">${user.totalSpent}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </Card>
              </motion.div>
            </div>
            </>
            )}

            {activeTab === 'users' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-[50vh] text-[#cbd5e1]">
                <Users className="w-16 h-16 mb-4 text-[#3b82f6]" />
                <h2 className="text-2xl font-semibold text-white">User Management</h2>
                <p>Manage all registered students and administrators.</p>
              </motion.div>
            )}
            
            {activeTab === 'products' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-[50vh] text-[#cbd5e1]">
                <ShoppingBag className="w-16 h-16 mb-4 text-[#06b6d4]" />
                <h2 className="text-2xl font-semibold text-white">Product Inventory</h2>
                <p>Review and manage product listings.</p>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-[50vh] text-[#cbd5e1]">
                <Settings className="w-16 h-16 mb-4 text-[#8b5cf6]" />
                <h2 className="text-2xl font-semibold text-white">Settings</h2>
                <p>Configure dashboard preferences and system settings.</p>
              </motion.div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
