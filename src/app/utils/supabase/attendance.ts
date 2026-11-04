import { supabase } from './client';

export interface AttendanceRecord {
  id: string;
  student_id: string;
  student_name?: string;
  school_id: string;
  admin_id: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  notes?: string;
  marked_at: string;
  updated_at: string;
}

export interface ConnectedStudent {
  id: string;
  school_id: string;
  admin_id: string;
  student_id: string;
  student_name: string;
  student_email: string;
  class_section?: string;
  roll_number?: string;
  status: string;
  connected_at: string;
}

// Connect a student to an admin's school using their unique code
export async function connectStudentToSchool(
  adminId: string,
  uniqueCode: string,
  classSection?: string,
  rollNumber?: string
): Promise<{ success: boolean; error?: string; data?: ConnectedStudent }> {
  try {
    // Get student profile by unique_code
    const { data: studentProfile, error: profileError } = await supabase
      .from('profiles')
      .select('id, email, full_name')
      .eq('unique_code', uniqueCode.toUpperCase())
      .eq('role', 'student')
      .single();

    if (profileError || !studentProfile) {
      return { success: false, error: 'Student not found with this unique code' };
    }

    // Generate school_id from admin_id (for simplicity)
    const schoolId = `school_${adminId}`;

    // Create connection
    const { data, error } = await supabase
      .from('school_student_connections')
      .insert({
        school_id: schoolId,
        admin_id: adminId,
        student_id: studentProfile.id,
        student_name: studentProfile.full_name,
        student_email: studentProfile.email,
        class_section: classSection,
        roll_number: rollNumber,
        status: 'active'
      })
      .select()
      .single();

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, data: data as ConnectedStudent };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to connect student' };
  }
}

// Get all students connected to an admin
export async function getConnectedStudents(adminId: string): Promise<ConnectedStudent[]> {
  try {
    const { data, error } = await supabase
      .from('school_student_connections')
      .select('*')
      .eq('admin_id', adminId)
      .eq('status', 'active')
      .order('student_name');

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching connected students:', error);
    return [];
  }
}

// Mark attendance for a student
export async function markAttendance(
  studentId: string,
  schoolId: string,
  adminId: string,
  date: string,
  status: 'present' | 'absent' | 'late',
  notes?: string
): Promise<{ success: boolean; error?: string; data?: AttendanceRecord }> {
  try {
    const { data, error } = await supabase
      .from('attendance_records')
      .upsert({
        student_id: studentId,
        school_id: schoolId,
        admin_id: adminId,
        date,
        status,
        notes,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'student_id,date'
      })
      .select()
      .single();

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, data: data as AttendanceRecord };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to mark attendance' };
  }
}

// Get attendance records for a student (for child/parent view)
export async function getStudentAttendance(
  studentId: string,
  startDate?: string,
  endDate?: string
): Promise<AttendanceRecord[]> {
  try {
    let query = supabase
      .from('attendance_records')
      .select('*')
      .eq('student_id', studentId)
      .order('date', { ascending: false });

    if (startDate) {
      query = query.gte('date', startDate);
    }
    if (endDate) {
      query = query.lte('date', endDate);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching student attendance:', error);
    return [];
  }
}

// Get attendance for all students on a specific date (for admin view)
export async function getAttendanceByDate(
  schoolId: string,
  date: string
): Promise<AttendanceRecord[]> {
  try {
    const { data, error } = await supabase
      .from('attendance_records')
      .select('*')
      .eq('school_id', schoolId)
      .eq('date', date);

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching attendance by date:', error);
    return [];
  }
}

// Subscribe to real-time attendance updates
export function subscribeToAttendance(
  studentId: string,
  callback: (payload: any) => void
) {
  const channel = supabase
    .channel(`attendance_${studentId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'attendance_records',
        filter: `student_id=eq.${studentId}`
      },
      callback
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

// Subscribe to all attendance updates for a school (admin view)
export function subscribeToSchoolAttendance(
  schoolId: string,
  callback: (payload: any) => void
) {
  const channel = supabase
    .channel(`school_attendance_${schoolId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'attendance_records',
        filter: `school_id=eq.${schoolId}`
      },
      callback
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

// Bulk mark attendance for multiple students
export async function bulkMarkAttendance(
  attendanceRecords: Array<{
    studentId: string;
    schoolId: string;
    adminId: string;
    date: string;
    status: 'present' | 'absent' | 'late';
    notes?: string;
  }>
): Promise<{ success: boolean; error?: string; count?: number }> {
  try {
    const records = attendanceRecords.map(record => ({
      student_id: record.studentId,
      school_id: record.schoolId,
      admin_id: record.adminId,
      date: record.date,
      status: record.status,
      notes: record.notes,
      updated_at: new Date().toISOString()
    }));

    const { data, error } = await supabase
      .from('attendance_records')
      .upsert(records, {
        onConflict: 'student_id,date'
      })
      .select();

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, count: data?.length || 0 };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to bulk mark attendance' };
  }
}

// Get attendance statistics
export async function getAttendanceStats(
  studentId: string,
  startDate: string,
  endDate: string
): Promise<{
  total: number;
  present: number;
  absent: number;
  late: number;
  percentage: number;
}> {
  try {
    const { data, error } = await supabase
      .from('attendance_records')
      .select('status')
      .eq('student_id', studentId)
      .gte('date', startDate)
      .lte('date', endDate);

    if (error) throw error;

    const total = data?.length || 0;
    const present = data?.filter(r => r.status === 'present').length || 0;
    const absent = data?.filter(r => r.status === 'absent').length || 0;
    const late = data?.filter(r => r.status === 'late').length || 0;
    const percentage = total > 0 ? (present / total) * 100 : 0;

    return { total, present, absent, late, percentage };
  } catch (error) {
    console.error('Error fetching attendance stats:', error);
    return { total: 0, present: 0, absent: 0, late: 0, percentage: 0 };
  }
}
