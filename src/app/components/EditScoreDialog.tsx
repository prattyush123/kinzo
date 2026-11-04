import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

interface EditScoreDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: { score: number; remarks: string }) => void;
  currentScore: number;
  maxScore: number;
  currentRemarks: string;
  title: string;
}

export function EditScoreDialog({
  open,
  onClose,
  onSave,
  currentScore,
  maxScore,
  currentRemarks,
  title,
}: EditScoreDialogProps) {
  const [score, setScore] = useState(currentScore.toString());
  const [remarks, setRemarks] = useState(currentRemarks);

  const handleSave = () => {
    const scoreNum = parseInt(score);
    if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > maxScore) {
      alert(`Please enter a valid score between 0 and ${maxScore}`);
      return;
    }
    onSave({ score: scoreNum, remarks });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="score">
              Score (out of {maxScore})
            </Label>
            <Input
              id="score"
              type="number"
              min="0"
              max={maxScore}
              value={score}
              onChange={(e) => setScore(e.target.value)}
              placeholder="Enter score"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="remarks">Remarks</Label>
            <Textarea
              id="remarks"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Enter teacher remarks..."
              rows={3}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1 bg-calm-blue hover:bg-calm-blue/90">
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
