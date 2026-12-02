import { useState } from 'react';
import { FaCheckCircle, FaSave, FaSlidersH } from 'react-icons/fa';
import { useLearning } from '../hooks/useLearning';

const PLAYBACK_SPEEDS = [0.5, 1, 1.25, 1.5, 2];
const REMINDER_CADENCES = [
  { value: 'off', label: 'Off' },
  { value: 'daily', label: 'Daily Reminder' },
  { value: 'weekly', label: 'Weekly Summary' },
];
const LANGUAGES = ['English', 'Spanish', 'French', 'German', 'Hindi'];

/**
 * User-specific video and study preference controls backed by LearningContext.
 */
function LearningPreferences() {
  const { learningPreferences, updateLearningPreferences } = useLearning();
  const [prefs, setPrefs] = useState(learningPreferences);
  const [savedNotice, setSavedNotice] = useState('');

  const updateField = (key, value) => {
    setSavedNotice('');
    setPrefs((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = (event) => {
    event.preventDefault();
    const result = updateLearningPreferences(prefs);
    if (result.success) {
      setSavedNotice(result.message);
    }
  };

  return (
    <section className="card em-dash-card p-4" aria-label="Learning preferences">
      <div className="pb-3 mb-3 border-bottom">
        <h2 className="h5 fw-bold text-dark mb-1 d-inline-flex align-items-center gap-2">
          <FaSlidersH size={15} className="text-primary" aria-hidden="true" />
          <span>Learning Preferences</span>
        </h2>
        <p className="text-muted small mb-0">
          Customize default video player behavior and study preferences stored locally.
        </p>
      </div>

      {savedNotice && (
        <div
          className="alert alert-success d-flex align-items-center gap-2 small py-2 px-3 mb-3"
          role="status"
        >
          <FaCheckCircle size={14} aria-hidden="true" />
          <span>{savedNotice}</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="d-flex flex-column gap-3 mb-4">
          <div className="d-flex align-items-center justify-content-between gap-3 p-3 bg-light rounded-3 border">
            <div>
              <label
                htmlFor="videoAutoplaySwitch"
                className="fw-semibold text-dark small d-block mb-1"
                style={{ cursor: 'pointer' }}
              >
                Video Autoplay
              </label>
              <p className="text-muted small mb-0">
                Automatically start demo playback when opening a lesson in the video player.
              </p>
            </div>
            <div className="form-check form-switch m-0 flex-shrink-0">
              <input
                id="videoAutoplaySwitch"
                type="checkbox"
                role="switch"
                className="form-check-input em-settings-switch"
                checked={Boolean(prefs.videoAutoplay)}
                onChange={(e) => updateField('videoAutoplay', e.target.checked)}
              />
            </div>
          </div>

          <div className="row g-3">
            <div className="col-md-4">
              <label htmlFor="prefSpeedSelect" className="form-label small fw-semibold text-dark">
                Preferred Playback Speed
              </label>
              <select
                id="prefSpeedSelect"
                className="form-select"
                value={prefs.playbackSpeed}
                onChange={(e) => updateField('playbackSpeed', Number(e.target.value))}
              >
                {PLAYBACK_SPEEDS.map((speed) => (
                  <option key={speed} value={speed}>
                    {speed}x
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label htmlFor="prefReminderSelect" className="form-label small fw-semibold text-dark">
                Learning Reminder Cadence
              </label>
              <select
                id="prefReminderSelect"
                className="form-select"
                value={prefs.learningReminder}
                onChange={(e) => updateField('learningReminder', e.target.value)}
              >
                {REMINDER_CADENCES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label htmlFor="prefLanguageSelect" className="form-label small fw-semibold text-dark">
                Preferred Language (UI Label)
              </label>
              <select
                id="prefLanguageSelect"
                className="form-select"
                value={prefs.preferredLanguage}
                onChange={(e) => updateField('preferredLanguage', e.target.value)}
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary fw-semibold d-inline-flex align-items-center gap-2"
        >
          <FaSave size={13} aria-hidden="true" />
          <span>Save Learning Preferences</span>
        </button>
      </form>
    </section>
  );
}

export default LearningPreferences;
