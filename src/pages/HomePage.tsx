import { useState, type FormEvent } from 'react';

import { decodeVin } from '../api/nhtsaApi';
import { useVinHistory } from '../hooks/useVinHistory';
import type { DecodeResult } from '../types/nhtsa';
import { validateVin } from '../utils/validateVin';

export function HomePage() {
  const [vin, setVin] = useState('');
  const [results, setResults] = useState<DecodeResult[]>([]);
  const [validationError, setValidationError] =
    useState<string | null>(null);
  const [requestError, setRequestError] =
    useState<string | null>(null);
  const [apiMessage, setApiMessage] = useState('');
  const [decodedVin, setDecodedVin] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { history, addVin } = useVinHistory();

  async function handleDecode(value: string) {
    const normalizedVin = value.trim().toUpperCase();
    const error = validateVin(normalizedVin);

    if (error) {
      setValidationError(error);
      setRequestError(null);
      setResults([]);
      return;
    }

    setVin(normalizedVin);
    setValidationError(null);
    setRequestError(null);
    setApiMessage('');
    setResults([]);
    setDecodedVin('');
    setIsLoading(true);

    try {
      const data = await decodeVin(normalizedVin);

      const filledResults = data.Results.filter(
        (item) =>
          typeof item.Value === 'string' &&
          item.Value.trim().length > 0,
      );

      setResults(filledResults);
      setApiMessage(data.Message ?? '');
      setDecodedVin(normalizedVin);

      addVin(normalizedVin);
    } catch (error) {
      setRequestError(
        error instanceof Error
          ? error.message
          : 'Не вдалося розшифрувати VIN-код',
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void handleDecode(vin);
  }

  function handleChange(value: string) {
    const normalizedValue = value.toUpperCase();

    setVin(normalizedValue);

    if (validationError) {
      setValidationError(validateVin(normalizedValue));
    }
  }

  return (
    <main>
      <section className="hero" aria-labelledby="decoder-title">
        <p className="eyebrow">Перевірка автомобіля</p>

        <h1 id="decoder-title">VIN Decoder</h1>

        <p className="hero-description">
          Введіть VIN-код, щоб отримати доступні характеристики
          транспортного засобу.
        </p>

        <form className="vin-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="vin">VIN-код</label>

          <div className="vin-form-row">
            <input
              id="vin"
              name="vin"
              type="text"
              value={vin}
              maxLength={17}
              placeholder="Наприклад, 1FTFW1CT5DFC10312"
              autoComplete="off"
              spellCheck={false}
              aria-invalid={Boolean(validationError)}
              aria-describedby={
                validationError ? 'vin-error' : 'vin-help'
              }
              onChange={(event) =>
                handleChange(event.target.value)
              }
            />

            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Завантаження...' : 'Розшифрувати'}
            </button>
          </div>

          <div className="vin-form-meta">
            <p id="vin-help">
              Латинські літери та цифри, максимум 17 символів
            </p>

            <span>{vin.length}/17</span>
          </div>

          {validationError && (
            <p
              id="vin-error"
              className="form-message error"
              role="alert"
            >
              {validationError}
            </p>
          )}
        </form>
      </section>

      {history.length > 0 && (
        <section
          className="history-section"
          aria-labelledby="history-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Історія</p>
              <h2 id="history-title">Останні запити</h2>
            </div>
          </div>

          <ul className="history-list">
            {history.map((historyVin) => (
              <li key={historyVin}>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => void handleDecode(historyVin)}
                >
                  <span>{historyVin}</span>
                  <span aria-hidden="true">Повторити →</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {requestError && (
        <section
          className="content-section error-section"
          role="alert"
        >
          <h2>Помилка запиту</h2>
          <p>{requestError}</p>
        </section>
      )}

      {apiMessage && (
        <section className="api-message" aria-live="polite">
          <strong>Повідомлення API:</strong> {apiMessage}
        </section>
      )}

      {!isLoading &&
        decodedVin &&
        results.length === 0 &&
        !requestError && (
          <section className="content-section">
            <h2>Дані не знайдено</h2>
            <p>
              API не повернув заповнених характеристик для VIN{' '}
              <strong>{decodedVin}</strong>.
            </p>
          </section>
        )}

      {results.length > 0 && (
        <section
          className="results-section"
          aria-labelledby="results-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Результат запиту</p>
              <h2 id="results-title">
                Характеристики автомобіля
              </h2>
            </div>

            <span>{results.length} значень</span>
          </div>

          <p className="decoded-vin">
            VIN: <strong>{decodedVin}</strong>
          </p>

          <dl className="results-grid">
            {results.map((item) => (
              <div
                className="result-card"
                key={`${item.VariableId}-${item.Value}`}
              >
                <dt>{item.Variable}</dt>
                <dd>{item.Value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </main>
  );
}