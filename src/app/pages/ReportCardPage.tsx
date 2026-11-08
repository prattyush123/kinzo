import {linkedRecords} from "../components/SchoolRecords";
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Download, FileText, Sparkles, CheckCircle2, TrendingUp, Award, Clock } from "lucide-react";
import { toast } from "sonner";

export function ReportCardPage(props: { onBack: () => void, userName?: string | null }) {
  return linkedRecords("Report card|Marks",props.onBack) ?? <SampleReportCardPage {...props}/>;
}

function SampleReportCardPage({ onBack, userName = "Student" }: { onBack: () => void, userName?: string | null }) {
  const [isGenerating, setIsGenerating] = useState(false);

  const reportData = {
    term: "Mid-Term Examination 2026",
    attendance: "94%",
    overallGrade: "A-",
    subjects: [
      { name: "Mathematics", grade: "A", marks: "92/100", trend: "up" },
      { name: "Science", grade: "B+", marks: "85/100", trend: "stable" },
      { name: "English", grade: "A-", marks: "89/100", trend: "up" },
      { name: "History", grade: "B", marks: "78/100", trend: "down" },
    ],
    aiRemark: "Excellent progress in quantitative subjects. Focus needed in historical analysis and memorization techniques. Consistency in attendance is commendable."
  };

  const handleDownloadPDF = () => {
    setIsGenerating(true);
    toast.promise(
      new Promise(resolve => setTimeout(resolve, 3000)),
      {
        loading: 'Triggering Supabase Edge Function to generate PDF...',
        success: () => {
          setIsGenerating(false);
          return 'Report Card PDF generated and downloaded successfully!';
        },
        error: 'Failed to generate PDF'
      }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white px-4 py-3 shadow-sm flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-bold text-lg leading-tight">Academic Report Card</h1>
            <p className="text-xs text-muted-foreground">Automated Edge Function PDF Gen</p>
          </div>
        </div>
      </div>

      <div className="p-4 max-w-4xl mx-auto mt-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Card className="border-2 shadow-sm relative overflow-hidden bg-white">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-[100px] -z-10"></div>
            
            <CardHeader className="border-b pb-4 mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl font-bold text-indigo-950 mb-1">{userName}'s Performance</CardTitle>
                  <CardDescription className="text-base text-slate-600 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> {reportData.term}
                  </CardDescription>
                </div>
                <Button 
                  onClick={handleDownloadPDF} 
                  disabled={isGenerating}
                  className="bg-indigo-600 hover:bg-indigo-700 shadow-sm"
                >
                  {isGenerating ? (
                    <div className="flex items-center gap-2">
                      <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                      Generating...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download PDF
                    </div>
                  )}
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Top Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-500 mb-1">Overall Grade</div>
                    <div className="text-2xl font-bold text-slate-800">{reportData.overallGrade}</div>
                  </div>
                </div>
                
                <div className="bg-green-50/50 border border-green-100 p-4 rounded-xl flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full text-green-600">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-500 mb-1">Attendance</div>
                    <div className="text-2xl font-bold text-slate-800">{reportData.attendance}</div>
                  </div>
                </div>
              </div>

              {/* Subject Breakdown */}
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-slate-500" />
                  Subject Breakdown
                </h3>
                <div className="border rounded-xl overflow-hidden bg-white">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 border-b">
                      <tr>
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Subject</th>
                        <th className="text-center py-3 px-4 font-semibold text-slate-600">Marks</th>
                        <th className="text-center py-3 px-4 font-semibold text-slate-600">Grade</th>
                        <th className="text-right py-3 px-4 font-semibold text-slate-600">Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reportData.subjects.map((sub, idx) => (
                        <tr key={idx} className="border-b last:border-0 hover:bg-slate-50/50">
                          <td className="py-3 px-4 font-medium text-slate-800">{sub.name}</td>
                          <td className="py-3 px-4 text-center text-slate-600 font-mono">{sub.marks}</td>
                          <td className="py-3 px-4 text-center">
                            <Badge variant="outline" className={`font-bold ${
                              sub.grade.includes('A') ? 'bg-green-50 text-green-700 border-green-200' :
                              sub.grade.includes('B') ? 'bg-blue-50 text-blue-700 border-blue-200' :
                              'bg-orange-50 text-orange-700 border-orange-200'
                            }`}>
                              {sub.grade}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-right">
                            {sub.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-500 inline-block" />}
                            {sub.trend === 'down' && <TrendingUp className="w-4 h-4 text-red-500 inline-block rotate-180" />}
                            {sub.trend === 'stable' && <span className="text-slate-400 font-bold">-</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* AI Remark */}
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-100 rounded-xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100/50 rounded-bl-full -z-10"></div>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  <h3 className="font-bold text-purple-900">AI-Generated Assessment</h3>
                </div>
                <p className="text-purple-800/80 leading-relaxed italic border-l-2 border-purple-300 pl-3">
                  "{reportData.aiRemark}"
                </p>
                <div className="mt-3 flex justify-end">
                  <span className="text-xs font-semibold text-purple-600 bg-purple-100 px-2 py-1 rounded-full border border-purple-200">Generated by Ava AI</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
