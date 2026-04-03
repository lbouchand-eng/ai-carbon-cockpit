"use client";

import { useState } from "react";
import { Bell, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

export function EmailAlertDialog() {
  const [email, setEmail] = useState("csrd.lead@company.com");
  const [threshold, setThreshold] = useState([85]);
  const [groupBudgetOnly, setGroupBudgetOnly] = useState(true);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" className="border-slate-700 text-slate-100" />}>
          <Bell className="mr-2 size-4" />
          Configure CSRD Alerts
      </DialogTrigger>
      <DialogContent className="border-slate-700 bg-slate-900 text-slate-100">
        <DialogHeader>
          <DialogTitle>Email Alert Configuration</DialogTitle>
          <DialogDescription>Simulated CSRD alerting workflow for annual carbon budget compliance.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm">CSRD Lead Email</label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} className="border-slate-700 bg-slate-800" />
          </div>
          <div className="space-y-2">
            <p className="text-sm">Alert threshold: <span className="font-mono">{threshold[0]}%</span> of annual budget</p>
            <Slider value={threshold} max={100} min={40} step={1} onValueChange={(value) => setThreshold(Array.isArray(value) ? [...value] : [value])} />
          </div>
          <div className="flex items-center justify-between rounded-md border border-slate-700 p-3">
            <p className="text-sm">Alert only on group budget breach</p>
            <Switch checked={groupBudgetOnly} onCheckedChange={setGroupBudgetOnly} />
          </div>
          <Button className="w-full bg-emerald-600 hover:bg-emerald-500">
            <Mail className="mr-2 size-4" />
            Send Test Alert
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
