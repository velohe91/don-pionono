import styles from "./PageHeader.module.css";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
};

export function PageHeader({ eyebrow, title, lead }: Props) {
  return (
    <header className={styles.header}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1>{title}</h1>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
    </header>
  );
}
