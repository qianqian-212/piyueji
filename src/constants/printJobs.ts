export interface PrintJob {
  id: string
  /** 试卷名称 */
  title: string
  /** 生成时间 */
  time: string
  /** 纸张规格 */
  paper: string
  /** 页数 */
  pages: string
}

/** 设计稿中的待打印列表。接入打印接口后改为接口数据。 */
export const PRINT_JOBS: PrintJob[] = [
  { id: 'job-1', title: '分数的加减法', time: '2026-12-12 12:00', paper: 'A4', pages: '3页' },
  { id: 'job-2', title: '分数的加减法', time: '2026-12-12 12:00', paper: 'A4', pages: '3页' },
  { id: 'job-3', title: '分数的加减法', time: '2026-12-12 12:00', paper: 'A4', pages: '3页' },
  { id: 'job-4', title: '分数的加减法', time: '2026-12-12 12:00', paper: 'A4', pages: '3页' },
]

/** 设计稿右上角的待打印份数。 */
export const PENDING_PRINT_COUNT = 5
