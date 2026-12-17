import printIcon from '@/assets/home/print.png'
import recordIcon from '@/assets/home/record.png'
import scanIcon from '@/assets/home/scan.png'

export interface HomeAction {
  id: string
  label: string
  icon: string
  gradient: string
  /** 点击后进入的路由名，未开发的功能留空 */
  routeName?: string
}

export const HOME_ACTIONS: HomeAction[] = [
  {
    id: 'record',
    label: '扫描录题',
    icon: recordIcon,
    gradient: 'linear-gradient(180deg, #fb63be 0%, #fea6e2 100%)',
    routeName: 'record',
  },
  {
    id: 'scan',
    label: '扫描学生卷',
    icon: scanIcon,
    gradient: 'linear-gradient(180deg, #6554f0 0%, #7d6fff 100%)',
    routeName: 'scan-paper',
  },
  {
    id: 'print',
    label: '试卷打印',
    icon: printIcon,
    gradient: 'linear-gradient(180deg, #2686ff 0%, #6ac2ff 100%)',
    routeName: 'print',
  },
]
