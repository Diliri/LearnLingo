import type { Teacher } from '../../types/teacher';

import { emptyFilters, type Filters } from '../../types/filters';

export function TeacherFilters({ teachers, filters, onChange }: {
  teachers: Teacher[]; filters: Filters; onChange: (value: Filters) => void;
}) {
  const languages = [...new Set(teachers.flatMap((teacher) => teacher.languages))].sort();
  const levels = [...new Set(teachers.flatMap((teacher) => teacher.levels))].sort();
  const prices = [...new Set(teachers.map((teacher) => teacher.price_per_hour))].sort((a, b) => a - b);
  return <div className="filters">
    <label>Language
      <select aria-label="Language" value={filters.language} onChange={(event) => onChange({ ...filters, language: event.target.value })}>
        <option value="">Any language</option>
        {languages.map((language) => <option key={language}>{language}</option>)}
      </select>
    </label>
    <label>Level
      <select aria-label="Level" value={filters.level} onChange={(event) => onChange({ ...filters, level: event.target.value })}>
        <option value="">Any level</option>
        {levels.map((level) => <option key={level}>{level}</option>)}
      </select>
    </label>
    <label>Maximum hourly rate
      <select aria-label="Maximum hourly rate" value={filters.price} onChange={(event) => onChange({ ...filters, price: event.target.value })}>
        <option value="">Any price</option>
        {prices.map((price) => <option key={price} value={price}>${price}</option>)}
      </select>
    </label>
    <button type="button" className="button button-outline" onClick={() => onChange(emptyFilters)}>Clear filters</button>
  </div>;
}
