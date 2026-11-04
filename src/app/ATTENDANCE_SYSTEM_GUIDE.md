# 📚 Kinzo Real-Time Attendance & Marks System

## Overview
The Kinzo platform now includes a comprehensive real-time attendance and marks management system that synchronizes data between admin, student, and parent accounts using Supabase.

## 🎯 Key Features

### 1. **Real-Time Synchronization**
- All attendance and marks updates are synced instantly across admin, student, and parent portals
- Uses Supabase real-time subscriptions for live updates
- No page refresh needed - changes appear immediately

### 2. **Student-Admin Connection System**
- Admins can connect students to their school/organization
- Each student connection includes:
  - Student name and email
  - Class/section information
  - Roll number
  - Connection status

### 3. **Attendance Management**
Admin capabilities:
- Mark attendance for connected students (Present, Absent, Late)
- Bulk attendance marking
- Add notes for each attendance entry
- View attendance statistics
- Filter by date

Student/Parent view:
- Real-time attendance records
- Attendance statistics (present, absent, late percentages)
- View by week, month, or all time
- Detailed attendance history with notes

### 4. **Marks/Grades Management**
Admin capabilities:
- Add marks for any subject and exam
- Auto-grade calculation based on percentage
- Bulk marks entry
- Edit and update marks records

Student/Parent view:
- Real-time marks updates
- Subject-wise performance
- Grade tracking
- Performance summaries

## 🔧 Technical Implementation

### Database Schema (Supabase)

#### **attendance_records** table:
```sql
- id: UUID (primary key)
- student_id: UUID (references profiles)
- school_id: UUID
- admin_id: UUID (references profiles)
- date: DATE
- status: TEXT ('present', 'absent', 'late')
- notes: TEXT (optional)
- marked_at: TIMESTAMP
- updated_at: TIMESTAMP
- UNIQUE constraint on (student_id, date)
```

#### **marks_records** table:
```sql
- id: UUID (primary key)
- student_id: UUID (references profiles)
- school_id: UUID
- admin_id: UUID (references profiles)
- subject: TEXT
- exam_name: TEXT
- marks_obtained: NUMERIC
- total_marks: NUMERIC
- grade: TEXT
- remarks: TEXT (optional)
- exam_date: DATE (optional)
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### **school_student_connections** table:
```sql
- id: UUID (primary key)
- school_id: UUID
- admin_id: UUID (references profiles)
- student_id: UUID (references profiles)
- student_name: TEXT
- student_email: TEXT
- class_section: TEXT (optional)
- roll_number: TEXT (optional)
- status: TEXT ('active', 'inactive')
- connected_at: TIMESTAMP
- UNIQUE constraint on (school_id, student_id)
```

### Security (Row Level Security)

All tables have RLS policies that ensure:
- Students can only view their own records
- Parents can view their children's records
- Admins can manage all records for their school
- Data isolation between different schools/admins

## 🚀 Usage Guide

### For Administrators

#### Step 1: Connect Students
1. Navigate to Admin Dashboard → "Student Database"
2. Click "Connect Student"
3. Enter student email (must have a registered Kinzo account)
4. Add student name, class, and roll number
5. Click "Connect Student"

#### Step 2: Mark Attendance
1. Navigate to "Attendance Entry"
2. Select date (defaults to today)
3. Mark each student as Present, Absent, or Late
4. Optionally add notes for any student
5. Click "Save Attendance"
6. Updates are instantly sent to students and parents!

#### Step 3: Add Marks
1. Navigate to "Marks & Results"
2. Select student, subject, and exam
3. Enter marks obtained and total marks
4. System auto-calculates grade
5. Optionally add remarks
6. Click "Save Marks"

### For Students

#### View Attendance:
1. Navigate to ERP → Attendance
2. View real-time attendance records
3. See statistics (present, absent, late)
4. Filter by week, month, or all time
5. View admin notes for each day

#### View Marks:
1. Navigate to ERP → Academics
2. View marks by subject
3. See grade calculations
4. View performance summaries

### For Parents

Parents have the same view as students but can see all their children's records if multiple children are linked to their account.

## 📡 Real-Time Updates

The system uses Supabase's real-time features:

```typescript
// Example: Subscribe to attendance updates
subscribeToAttendance(studentId, (payload) => {
  console.log('New attendance update:', payload);
  // Automatically refresh UI
});
```

When an admin marks attendance:
1. Data is saved to Supabase
2. Real-time trigger fires
3. All connected clients receive update
4. UI updates automatically without refresh

## 🔐 Data Flow

```
Admin Portal (Mark Attendance)
    ↓
Supabase Database (attendance_records table)
    ↓
Real-time Trigger
    ↓
    ├→ Student Portal (Updates UI)
    └→ Parent Portal (Updates UI)
```

## 📊 API Functions

Located in `/utils/supabase/`:

### attendance.ts
- `connectStudentToSchool()` - Link student to admin
- `getConnectedStudents()` - Fetch all connected students
- `markAttendance()` - Mark single attendance
- `bulkMarkAttendance()` - Mark multiple students
- `getStudentAttendance()` - Fetch student's attendance
- `getAttendanceStats()` - Calculate statistics
- `subscribeToAttendance()` - Real-time subscription

### marks.ts
- `addMarks()` - Add marks record
- `updateMarks()` - Update existing marks
- `getStudentMarks()` - Fetch student's marks
- `bulkAddMarks()` - Add multiple marks
- `getStudentPerformanceSummary()` - Calculate performance
- `subscribeToMarks()` - Real-time subscription

## 🎨 Components

### Admin Components:
- `AdminAttendanceManager` - Full attendance management UI
- `AdminStudentConnector` - Student connection interface

### Student/Parent Components:
- `StudentAttendanceViewer` - Real-time attendance display with statistics

## 🔄 Database Setup

Run the updated `/supabase/schema.sql` in your Supabase SQL Editor to create all required tables and RLS policies.

The schema includes:
- Table creation
- RLS policy setup
- Real-time triggers
- Security rules

## 🌟 Best Practices

1. **Always connect students first** before marking attendance
2. **Use bulk operations** when marking attendance for many students
3. **Add notes** to attendance for better communication
4. **Regular backups** of attendance data
5. **Monitor real-time subscriptions** to avoid memory leaks

## 🐛 Troubleshooting

**Attendance not showing:**
- Verify student is connected to admin portal
- Check RLS policies are enabled
- Ensure student email matches registered account

**Real-time updates not working:**
- Check Supabase real-time is enabled
- Verify subscription is properly set up
- Check browser console for errors

**Permission errors:**
- Verify user role is correctly set
- Check RLS policies in Supabase dashboard
- Ensure auth session is valid

## 📈 Future Enhancements

- Bulk import students from CSV
- Attendance reports and analytics
- Parent notifications on absence
- Automated attendance percentage calculations for report cards
- Integration with school management systems
- SMS/Email alerts for attendance
- Biometric attendance integration

## 🤝 Support

For issues or questions about the attendance system, refer to the main Kinzo documentation or check the component source code in:
- `/components/AdminAttendanceManager.tsx`
- `/components/AdminStudentConnector.tsx`
- `/components/StudentAttendanceViewer.tsx`
- `/utils/supabase/attendance.ts`
- `/utils/supabase/marks.ts`
