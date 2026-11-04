import { supabase } from './client';

export interface MarksRecord {
  id: string;
  student_id: string;
  school_id: string;
  admin_id: string;
  subject: string;
  exam_name: string;
  marks_obtained: number;
  total_marks: number;
  grade?: string;
  remarks?: string;
  exam_date?: string;
  created_at: string;
  updated_at: string;
}

// Add marks for a student
export async function addMarks(
  studentId: string,
  schoolId: string,
  adminId: string,
  subject: string,
  examName: string,
  marksObtained: number,
  totalMarks: number,
  grade?: string,
  remarks?: string,
  examDate?: string
): Promise<{ success: boolean; error?: string; data?: MarksRecord }> {
  try {
    const { data, error } = await supabase
      .from('marks_records')
      .insert({
        student_id: studentId,
        school_id: schoolId,
        admin_id: adminId,
        subject,
        exam_name: examName,
        marks_obtained: marksObtained,
        total_marks: totalMarks,
        grade: grade || calculateGrade(marksObtained, totalMarks),
        remarks,
        exam_date: examDate,
        updated_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, data: data as MarksRecord };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to add marks' };
  }
}

// Update marks record
export async function updateMarks(
  marksId: string,
  updates: Partial<{
    marks_obtained: number;
    total_marks: number;
    grade: string;
    remarks: string;
    exam_date: string;
  }>
): Promise<{ success: boolean; error?: string; data?: MarksRecord }> {
  try {
    const { data, error } = await supabase
      .from('marks_records')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', marksId)
      .select()
      .single();

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, data: data as MarksRecord };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to update marks' };
  }
}

// Get marks for a student
export async function getStudentMarks(
  studentId: string,
  subject?: string,
  examName?: string
): Promise<MarksRecord[]> {
  try {
    let query = supabase
      .from('marks_records')
      .select('*')
      .eq('student_id', studentId)
      .order('exam_date', { ascending: false });

    if (subject) {
      query = query.eq('subject', subject);
    }
    if (examName) {
      query = query.eq('exam_name', examName);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching student marks:', error);
    return [];
  }
}

// Get marks for all students in a school
export async function getSchoolMarks(
  schoolId: string,
  examName?: string,
  subject?: string
): Promise<MarksRecord[]> {
  try {
    let query = supabase
      .from('marks_records')
      .select('*')
      .eq('school_id', schoolId)
      .order('created_at', { ascending: false });

    if (examName) {
      query = query.eq('exam_name', examName);
    }
    if (subject) {
      query = query.eq('subject', subject);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching school marks:', error);
    return [];
  }
}

// Bulk add marks for multiple students
export async function bulkAddMarks(
  marksRecords: Array<{
    studentId: string;
    schoolId: string;
    adminId: string;
    subject: string;
    examName: string;
    marksObtained: number;
    totalMarks: number;
    grade?: string;
    remarks?: string;
    examDate?: string;
  }>
): Promise<{ success: boolean; error?: string; count?: number }> {
  try {
    const records = marksRecords.map(record => ({
      student_id: record.studentId,
      school_id: record.schoolId,
      admin_id: record.adminId,
      subject: record.subject,
      exam_name: record.examName,
      marks_obtained: record.marksObtained,
      total_marks: record.totalMarks,
      grade: record.grade || calculateGrade(record.marksObtained, record.totalMarks),
      remarks: record.remarks,
      exam_date: record.examDate,
      updated_at: new Date().toISOString()
    }));

    const { data, error } = await supabase
      .from('marks_records')
      .insert(records)
      .select();

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, count: data?.length || 0 };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to bulk add marks' };
  }
}

// Subscribe to real-time marks updates for a student
export function subscribeToMarks(
  studentId: string,
  callback: (payload: any) => void
) {
  const channel = supabase
    .channel(`marks_${studentId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'marks_records',
        filter: `student_id=eq.${studentId}`
      },
      callback
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

// Subscribe to all marks updates for a school (admin view)
export function subscribeToSchoolMarks(
  schoolId: string,
  callback: (payload: any) => void
) {
  const channel = supabase
    .channel(`school_marks_${schoolId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'marks_records',
        filter: `school_id=eq.${schoolId}`
      },
      callback
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

// Calculate grade based on percentage
function calculateGrade(obtained: number, total: number): string {
  if (total === 0) return 'N/A';
  const percentage = (obtained / total) * 100;

  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B+';
  if (percentage >= 60) return 'B';
  if (percentage >= 50) return 'C';
  if (percentage >= 40) return 'D';
  return 'F';
}

// Get student performance summary
export async function getStudentPerformanceSummary(
  studentId: string,
  examName?: string
): Promise<{
  totalSubjects: number;
  averagePercentage: number;
  totalMarksObtained: number;
  totalMarks: number;
  grades: { [key: string]: string };
  subjectWise: Array<{
    subject: string;
    marksObtained: number;
    totalMarks: number;
    percentage: number;
    grade: string;
  }>;
}> {
  try {
    let query = supabase
      .from('marks_records')
      .select('*')
      .eq('student_id', studentId);

    if (examName) {
      query = query.eq('exam_name', examName);
    }

    const { data, error } = await query;

    if (error) throw error;

    const records = data || [];
    const totalSubjects = records.length;
    const totalMarksObtained = records.reduce((sum, r) => sum + parseFloat(r.marks_obtained.toString()), 0);
    const totalMarks = records.reduce((sum, r) => sum + parseFloat(r.total_marks.toString()), 0);
    const averagePercentage = totalMarks > 0 ? (totalMarksObtained / totalMarks) * 100 : 0;

    const grades: { [key: string]: string } = {};
    const subjectWise = records.map(record => {
      const percentage = (parseFloat(record.marks_obtained.toString()) / parseFloat(record.total_marks.toString())) * 100;
      grades[record.subject] = record.grade || 'N/A';
      return {
        subject: record.subject,
        marksObtained: parseFloat(record.marks_obtained.toString()),
        totalMarks: parseFloat(record.total_marks.toString()),
        percentage,
        grade: record.grade || calculateGrade(parseFloat(record.marks_obtained.toString()), parseFloat(record.total_marks.toString()))
      };
    });

    return {
      totalSubjects,
      averagePercentage,
      totalMarksObtained,
      totalMarks,
      grades,
      subjectWise
    };
  } catch (error) {
    console.error('Error fetching performance summary:', error);
    return {
      totalSubjects: 0,
      averagePercentage: 0,
      totalMarksObtained: 0,
      totalMarks: 0,
      grades: {},
      subjectWise: []
    };
  }
}

// Delete marks record
export async function deleteMarks(marksId: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase
      .from('marks_records')
      .delete()
      .eq('id', marksId);

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to delete marks' };
  }
}
