import { useEffect, useState } from "react";

import { useEnvironmentStore } from "@core/store/environment-store";

export const useEnvironmentProviders = () => {
  const [isLoadingEnvironment, setIsLoadingEnvironment] = useState(false);
  const { updateEnvironment } = useEnvironmentStore();

  useEffect(() => {
    fetchEnvironment();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchEnvironment = async () => {
    try {
      const response = await fetch("/api/environment", {
        method: "GET",
        cache: "default",
      });
      const data = await response.json();
      updateEnvironment(data.API_URL);
      setIsLoadingEnvironment(false);
    } catch (error) {
      console.error("Error fetching environment variables:", error);
      setIsLoadingEnvironment(false);
    }
  };

  return {
    isLoadingEnvironment,
  };
};
