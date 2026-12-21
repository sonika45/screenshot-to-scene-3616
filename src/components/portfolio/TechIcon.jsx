import { siPython, siJavascript, siHtml5, siCss, siPostgresql, siMysql, siFastapi, siGithub, siGit, siPandas, siNumpy, siScikitlearn, siTensorflow, siReact, siSqlite, siJupyter } from 'simple-icons';
const icons = { Python: siPython, JavaScript: siJavascript, HTML5: siHtml5, CSS3: siCss, PostgreSQL: siPostgresql, MySQL: siMysql, FastAPI: siFastapi, GitHub: siGithub, Git: siGit, Pandas: siPandas, NumPy: siNumpy, 'Scikit-learn': siScikitlearn, TensorFlow: siTensorflow, React: siReact, SQLite: siSqlite, Jupyter: siJupyter };
export default function TechIcon({ name, size = 25 }) {
  const icon = icons[name];
  return icon ? <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={name}><path fill={`#${icon.hex}`} d={icon.path} /></svg> : <span className="tech-letter">{name.slice(0, 2)}</span>;
}
