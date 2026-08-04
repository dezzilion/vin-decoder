import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { getVehicleVariables } from '../api/nhtsaApi';
import type { VehicleVariable } from '../types/nhtsa';
import { stripHtml } from '../utils/stripHtml';

export function VariableDetailsPage() {
  const { variableId } = useParams<{ variableId: string }>();

  const [variable, setVariable] =
    useState<VehicleVariable | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadVariable() {
      const id = Number(variableId);

      if (!Number.isInteger(id) || id <= 0) {
        setError('Некоректний ID змінної');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        const data = await getVehicleVariables(
          controller.signal,
        );

        const foundVariable =
          data.Results.find((item) => item.ID === id) ?? null;

        setVariable(foundVariable);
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
            : 'Не вдалося завантажити змінну',
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadVariable();

    return () => controller.abort();
  }, [variableId]);

  return (
    <main>
      <Link className="back-link" to="/variables">
        ← Повернутися до списку змінних
      </Link>

      {isLoading && (
        <section className="content-section" aria-live="polite">
          <p>Завантаження інформації...</p>
        </section>
      )}

      {error && (
        <section
          className="content-section error-section"
          role="alert"
        >
          <h1>Помилка</h1>
          <p>{error}</p>
        </section>
      )}

      {!isLoading && !error && !variable && (
        <section className="content-section">
          <h1>Змінну не знайдено</h1>
          <p>
            Змінної з ID <strong>{variableId}</strong> не існує.
          </p>
        </section>
      )}

      {!isLoading && !error && variable && (
        <article className="variable-details">
          <header className="variable-details-header">
            <p className="eyebrow">
              {variable.GroupName || 'Без групи'}
            </p>

            <h1>{variable.Name}</h1>

            <p>
              Детальна інформація про змінну транспортного
              засобу.
            </p>
          </header>

          <section aria-labelledby="description-title">
            <h2 id="description-title">Опис</h2>

            <p className="variable-full-description">
              {stripHtml(variable.Description) ||
                'Опис для цієї змінної відсутній.'}
            </p>
          </section>

          <section aria-labelledby="information-title">
            <h2 id="information-title">
              Технічна інформація
            </h2>

            <dl className="variable-metadata">
              <div>
                <dt>ID змінної</dt>
                <dd>{variable.ID}</dd>
              </div>

              <div>
                <dt>Група</dt>
                <dd>{variable.GroupName || 'Не вказано'}</dd>
              </div>

              <div>
                <dt>Тип даних</dt>
                <dd>{variable.DataType || 'Не вказано'}</dd>
              </div>
            </dl>
          </section>
        </article>
      )}
    </main>
  );
}