'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Users, CircleCheck as CheckCircle, Clock, LogOut, Heart } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export default function DoctorDashboard() {
  const router = useRouter();
  const [doctorId, setDoctorId] = useState<string | null>(null);
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayAppointments: 0,
    completedToday: 0,
  });
  const [appointments, setAppointments] = useState<any[]>([]);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [prescription, setPrescription] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (doctorId) {
      fetchStats();
      fetchAppointments();
    }
  }, [doctorId]);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/signin');
      return;
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'doctor') {
      router.push('/signin');
      return;
    }

    const { data: doctor } = await supabase
      .from('doctors')
      .select('id')
      .eq('profile_id', user.id)
      .single();

    if (doctor) {
      setDoctorId(doctor.id);
    }
  };

  const fetchStats = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];

      const { count: patients } = await supabase
        .from('appointments')
        .select('patient_id', { count: 'exact', head: true })
        .eq('doctor_id', doctorId);

      const { count: todayAppts } = await supabase
        .from('appointments')
        .select('*', { count: 'exact', head: true })
        .eq('doctor_id', doctorId)
        .eq('appointment_date', today);

      const { count: completed } = await supabase
        .from('appointments')
        .select('*', { count: 'exact', head: true })
        .eq('doctor_id', doctorId)
        .eq('appointment_date', today)
        .eq('status', 'completed');

      setStats({
        totalPatients: patients || 0,
        todayAppointments: todayAppts || 0,
        completedToday: completed || 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchAppointments = async () => {
    try {
      const { data, error } = await supabase
        .from('appointments')
        .select(`
          *,
          patient:profiles!appointments_patient_id_fkey(full_name, email, phone)
        `)
        .eq('doctor_id', doctorId)
        .order('appointment_date', { ascending: true })
        .order('appointment_time', { ascending: true });

      if (error) throw error;
      setAppointments(data || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAppointment = async (appointmentId: string, status: string) => {
    try {
      const updates: any = { status, updated_at: new Date().toISOString() };
      if (prescription) updates.prescription = prescription;
      if (notes) updates.notes = notes;

      const { error } = await supabase
        .from('appointments')
        .update(updates)
        .eq('id', appointmentId);

      if (error) throw error;

      fetchStats();
      fetchAppointments();
      setSelectedAppointment(null);
      setPrescription('');
      setNotes('');
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-purple-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Heart className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-purple-900">HealingMonk Doctor</span>
          </Link>
          <Button onClick={handleSignOut} variant="outline">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-purple-900 mb-8">Doctor Dashboard</h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
              <Users className="w-4 h-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPatients}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
              <Calendar className="w-4 h-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.todayAppointments}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
              <CheckCircle className="w-4 h-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completedToday}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Appointments</CardTitle>
            <CardDescription>Manage your patient appointments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 bg-white border rounded-lg">
                  <div className="flex-1">
                    <p className="font-semibold text-purple-900">
                      {appointment.patient?.full_name || 'N/A'}
                    </p>
                    <p className="text-sm text-gray-600">{appointment.patient?.email}</p>
                    <p className="text-sm text-gray-600">Phone: {appointment.patient?.phone}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(appointment.appointment_date).toLocaleDateString()} at {appointment.appointment_time}
                    </p>
                    {appointment.symptoms && (
                      <p className="text-sm text-gray-700 mt-2">
                        <span className="font-semibold">Symptoms:</span> {appointment.symptoms}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {appointment.status}
                    </span>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedAppointment(appointment)}
                        >
                          Manage
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Manage Appointment</DialogTitle>
                          <DialogDescription>
                            Update appointment status and add prescription/notes
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2">Patient Information</h4>
                            <p>Name: {appointment.patient?.full_name}</p>
                            <p>Email: {appointment.patient?.email}</p>
                            <p>Phone: {appointment.patient?.phone}</p>
                            <p>Date: {new Date(appointment.appointment_date).toLocaleDateString()}</p>
                            <p>Time: {appointment.appointment_time}</p>
                          </div>
                          {appointment.symptoms && (
                            <div>
                              <h4 className="font-semibold mb-2">Symptoms</h4>
                              <p className="text-sm">{appointment.symptoms}</p>
                            </div>
                          )}
                          <div>
                            <h4 className="font-semibold mb-2">Prescription</h4>
                            <Textarea
                              placeholder="Enter prescription..."
                              value={prescription}
                              onChange={(e) => setPrescription(e.target.value)}
                              rows={4}
                            />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Notes</h4>
                            <Textarea
                              placeholder="Enter notes..."
                              value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              rows={4}
                            />
                          </div>
                          <div className="flex space-x-2">
                            {appointment.status === 'pending' && (
                              <Button
                                onClick={() => handleUpdateAppointment(appointment.id, 'confirmed')}
                                className="flex-1 bg-green-600 hover:bg-green-700"
                              >
                                Confirm
                              </Button>
                            )}
                            {(appointment.status === 'pending' || appointment.status === 'confirmed') && (
                              <Button
                                onClick={() => handleUpdateAppointment(appointment.id, 'completed')}
                                className="flex-1 bg-blue-600 hover:bg-blue-700"
                              >
                                Mark Complete
                              </Button>
                            )}
                            <Button
                              onClick={() => handleUpdateAppointment(appointment.id, 'cancelled')}
                              variant="destructive"
                              className="flex-1"
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              ))}
              {appointments.length === 0 && (
                <p className="text-center text-gray-500 py-8">No appointments yet</p>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
