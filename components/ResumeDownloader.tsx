"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Bot, Code, Download } from "lucide-react";

export function ResumeDownload() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="px-4 py-2 @md/hero:px-6 @md/hero:py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
          <Download className="w-4 h-4" />
          Get Resume
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-card border-primary/20">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Download CV</DialogTitle>
          <DialogDescription>
            Select the version that best matches your opportunity.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <a
            href="/Sankaranarayanan_Robotics_CV.pdf"
            download
            className="flex items-center justify-between p-4 rounded-xl border-2 border-primary/10 bg-muted/30 hover:border-primary/50 hover:bg-primary/5 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                <Bot className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-bold">Robotics Web and Systems</p>
                <p className="text-xs text-muted-foreground">
                  ROS2, Real-time, Web system
                </p>
              </div>
            </div>
            <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
          </a>

          <a
            href="/Sankaranarayanan_Software_CV.pdf"
            download
            className="flex items-center justify-between p-4 rounded-xl border-2 border-primary/10 bg-muted/30 hover:border-primary/50 hover:bg-primary/5 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                <Code className="w-6 h-6 text-blue-500" />
              </div>
              <div className="text-left">
                <p className="font-bold">Fullstack Development</p>
                <p className="text-xs text-muted-foreground">
                  Fullstack, Cloud, APIs
                </p>
              </div>
            </div>
            <Download className="w-5 h-5 text-muted-foreground group-hover:text-blue-500" />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
