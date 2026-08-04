import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { stripHtml } from '../utils/stripHtml';

import { getVehicleVariables } from '../api/nhtsaApi';
import type { VehicleVariable } from '../types/nhtsa';

export function VariablesPage() {
  const [variables, setVariables] = useState<VehicleVariable[]>([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadVariables() {
      try {
        setIsLoading(true);
        setError(null);

        const data = await getVehicleVariables(controller.signal);

        setVariables(data.Results);
      } catch (error) {
        if (
          error instanceof DOMException &&
          error.name === 'AbortError'
        ) {
          return;
        }

        setError(
          error instanceof Error
            ? error.message
            : 'Не вдалося завантажити список змінних',
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadVariables();

    return () => controller.abort();
  }, []);

  const filteredVariables = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return variables;
    }

    return variables.filter((variable) => {
      const searchableText = [
        variable.Name,
        variable.Description,
        variable.GroupName,
        variable.DataType,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [search, variables]);

  return (
    <main>
      <section className="page-header">
        <p className="eyebrow">Довідник NHTSA</p>
        <h1>Змінні транспортного засобу</h1>
        <p>
          Перелік характеристик, які можуть бути отримані під час
          розшифрування VIN-коду.
        </p>

        <label className="variables-search">
          <span>Пошук змінної</span>

          <input
            type="search"
            value={search}
            placeholder="Наприклад, model, engine або manufacturer"
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </section>

      {isLoading && (
        <section className="content-section" aria-live="polite">
          <p>Завантаження змінних...</p>
        </section>
      )}

      {error && (
        <section
          className="content-section error-section"
          role="alert"
        >
          <h2>Помилка завантаження</h2>
          <p>{error}</p>
        </section>
      )}

      {!isLoading && !error && (
        <section
          className="variables-section"
          aria-labelledby="variables-title"
        >
          <div className="section-heading">
            <h2 id="variables-title">Доступні змінні</h2>
            <span>{filteredVariables.length} результатів</span>
          </div>

          {filteredVariables.length === 0 ? (
            <p className="empty-message">
              За вашим запитом нічого не знайдено.
            </p>
          ) : (
            <ul className="variables-list">
              {filteredVariables.map((variable) => (
                <li key={variable.ID}>
                  <article className="variable-card">
                    <div>
                      <p className="variable-group">
                        {variable.GroupName || 'Без групи'}
                      </p>

                      <h3>{variable.Name}</h3>

                        {variable.Description && (
                        <p className="variable-description">
                            {stripHtml(variable.Description)}
                        </p>
                        )}
                    </div>

                    <Link to={`/variables/${variable.ID}`}>
                      Детальніше →
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}