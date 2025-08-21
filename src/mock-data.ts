export interface ITask {
  id: string;
  name: string;
  description?: string; // Описание может отсутствовать
}

export interface IColumn {
  title: string;
  issues: ITask[];
}

export const dataMock: IColumn[] = [
  {
    title: 'Backlog',
    issues: [
      {
        id: 'task-1',
        name: 'Sprint bugfix',
        description: 'Fix all the bugs',
      },
      {
        id: 'task-2',
        name: 'Main page – performance issues',
        description: 'Это был темный лес, издали казавшийся непроходимым. Там Пахапиль охотился, глушил рыбу, спал на еловых ветках. Короче – жил, пока русские не выгнали оккупантов. А когда немцы ушли, Пахапиль вернулся. Он появился в Раквере, где советский капитан наградил его медалью. Медаль была украшена четырьмя непонятными словами, фигурой и восклицательным знаком.',

      },
    ],
  },
  {
    title: 'Ready',
    issues: [
      {
        id: 'task-3',
        name: 'User page – performance issues',
        description: 'Optimize user page loading',
      },
    ],
  },
  {
    title: 'In Progress',
    issues: [
       {
        id: 'task-4',
        name: 'Auth bugfix',
      },
    ],
  },
  {
    title: 'Finished',
    issues: [],
  },
];
