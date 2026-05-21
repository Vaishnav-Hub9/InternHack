import type { Request, Response, NextFunction } from "express";

import { InterviewProgressService } from "./interview-progress.service.js";
import { updateInterviewProgressSchema } from "./interview-progress.validation.js";

export class InterviewProgressController {
  constructor(
    private interviewProgressService: InterviewProgressService
  ) {}

  async getProgress(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const studentId = req.user!.id;

      const progress =
        await this.interviewProgressService.getProgress(studentId);

      return res.json(progress);
    } catch (err) {
      next(err);
    }
  }

  async updateProgress(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const studentId = req.user!.id;

      const validation = updateInterviewProgressSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({
          message: "Validation failed",
          errors: validation.error.flatten(),
        });
      }

      const { questionId, action } = validation.data;

      const updatedProgress =
        await this.interviewProgressService.updateProgress(
          studentId,
          questionId,
          action
        );

      return res.json(updatedProgress);
    } catch (err) {
      next(err);
    }
  }
}