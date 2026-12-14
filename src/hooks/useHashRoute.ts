import {useCallback, useEffect, useState} from 'react';
import type {ParsedHashRoute, RouteId} from '../types/domain';
import {buildHashRoute, parseHashState} from '../utils/hashRoute';

export function useHashRoute() {
  const [hashState, setHashState] = useState<ParsedHashRoute>(() =>
    typeof window !== 'undefined'
      ? parseHashState(window.location.hash)
      : {route: 'home', topicId: null}
  );

  useEffect(() => {
    const handleHashChange = () => {
      setHashState(parseHashState(window.location.hash));
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback(
    (nextRoute: RouteId, nextTopicId: number | null = null) => {
      const targetHash = buildHashRoute(nextRoute, nextTopicId);
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      } else {
        setHashState({route: nextRoute, topicId: nextTopicId});
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    []
  );

  return {
    route: hashState.route,
    topicId: hashState.topicId,
    navigate,
  };
}
