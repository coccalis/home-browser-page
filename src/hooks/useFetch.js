import { useEffect, useState } from "react";
import axios from "axios";

function useFetch(url, { params, refreshMs } = {}) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let controller;

    const load = async () => {
      controller?.abort();
      controller = new AbortController();
      try {
        const { data } = await axios.get(url, {
          params,
          timeout: 10_000,
          signal: controller.signal,
        });
        setState({ data, loading: false, error: null });
      } catch (err) {
        if (axios.isCancel(err)) return;
        setState((prev) => ({ ...prev, loading: false, error: err }));
      }
    };

    load();
    const id = refreshMs ? setInterval(load, refreshMs) : null;

    return () => {
      controller?.abort();
      if (id) clearInterval(id);
    };
  }, [url, params, refreshMs]);

  return state;
}

export default useFetch;
