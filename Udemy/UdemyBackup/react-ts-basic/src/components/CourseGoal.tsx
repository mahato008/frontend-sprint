import { type PropsWithChildren } from 'react';

type CourseGoalProps = PropsWithChildren<{
    id:number;
    title:string;
    onDeleteGoal: (id:number)=> void}>;

export default function CourseGoal({ title, children, id ,onDeleteGoal}: CourseGoalProps) {
  return (
    <article>
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
      <button onClick={(event)=>onDeleteGoal(id)}>Delete</button>
    </article>
  );
}
