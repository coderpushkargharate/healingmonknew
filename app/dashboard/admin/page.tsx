'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Users, Activity, TrendingUp, LogOut, Heart, ChartBar as BarChart3, CircleAlert as AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalPatients: 24,
    totalDoctors: 8,
    totalAppointments: 156,
    pendingAppointments: 12,
    completedToday: 8,
    cancelledAppointments: 5,
  });
  const [recentAppointments, setRecentAppointments] = useState<any[]>([
    {
      id: '1',
      patientName: 'John Doe',
      doctorName: 'Dr. Radhika',
      status: 'pending',
      date: new Date(),
      specialty: 'Back Pain',
    },
    {
      id: '2',
      patientName: 'Sarah Smith',
      doctorName: 'Dr. Krishnapriya',
      status: 'confirmed',
      date: new Date(),
      specialty: 'Neck Pain',
    },
  ]);
  const [users, setUsers] = useState<any[]>([
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'user', joined: '2024-03-01' },
    { id: '2', name: 'Sarah Smith', email: 'sarah@example.com', role: 'user', joined: '2024-03-15' },
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const userRole = localStorage.getItem('userRole');
    const authToken = localStorage.getItem('authToken');

    if (!authToken || userRole !== 'admin') {
      router.push('/signin');
      return;
    }
  };

  const handleSignOut = async () => {
    localStorage.clear();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <header className="bg-white border-b sticky top-0 z-10 shadow">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Heart className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-purple-900">HealingMonk Admin</span>
          </Link>
          <Button onClick={handleSignOut} variant="outline" className="bg-red-50 hover:bg-red-100">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-purple-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage platform, users, and monitor system health</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="border-l-4 border-l-purple-600">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
              <Users className="w-5 h-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-900">{stats.totalPatients}</div>
              <p className="text-xs text-gray-500 mt-2">Active registered users</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-600">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Doctors</CardTitle>
              <Activity className="w-5 h-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{stats.totalDoctors}</div>
              <p className="text-xs text-gray-500 mt-2">Active physiotherapists</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-600">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Appointments</CardTitle>
              <Calendar className="w-5 h-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{stats.totalAppointments}</div>
              <p className="text-xs text-gray-500 mt-2">All time bookings</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-yellow-600">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pending Appointments</CardTitle>
              <AlertCircle className="w-5 h-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingAppointments}</div>
              <p className="text-xs text-gray-500 mt-2">Awaiting confirmation</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
              <BarChart3 className="w-5 h-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500">{stats.completedToday}</div>
              <p className="text-xs text-gray-500 mt-2">Today's sessions</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-600">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Cancelled</CardTitle>
              <TrendingUp className="w-5 h-5 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{stats.cancelledAppointments}</div>
              <p className="text-xs text-gray-500 mt-2">This month</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="appointments" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="appointments">Recent Appointments</TabsTrigger>
            <TabsTrigger value="users">Users Management</TabsTrigger>
          </TabsList>

          <TabsContent value="appointments" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Appointments</CardTitle>
                <CardDescription>Latest bookings from patients</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-4 bg-white border rounded-lg hover:shadow-md transition">
                      <div className="flex-1">
                        <p className="font-semibold text-purple-900">{appointment.patientName}</p>
                        <p className="text-sm text-gray-600">Doctor: {appointment.doctorName}</p>
                        <p className="text-xs text-gray-500 mt-1">{appointment.specialty}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {appointment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Users Management</CardTitle>
                <CardDescription>Manage user accounts and permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 bg-white border rounded-lg hover:shadow-md transition">
                      <div className="flex-1">
                        <p className="font-semibold text-purple-900">{user.name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <p className="text-xs text-gray-500 mt-1">Joined: {user.joined}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                          {user.role}
                        </span>
                        <Button variant="outline" size="sm">Edit</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
