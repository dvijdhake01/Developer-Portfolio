// Hook to check if the resume PDF exists at public/resume/Dvij-Dhake-Resume.pdf
// The Download Resume button is hidden until a real PDF is added.

import { useEffect, useState } from 'react';

const RESUME_PATH = '/resume/Dvij-Dhake-Resume.pdf';

export function useResumeAvailable() {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    fetch(RESUME_PATH, { method: 'HEAD', cache: 'no-store' })
      .then((res) => setAvailable(res.ok))
      .catch(() => setAvailable(false));
  }, []);

  return available;
}
