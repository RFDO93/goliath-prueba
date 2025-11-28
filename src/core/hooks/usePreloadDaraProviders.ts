import { useActionState, useEffect, startTransition } from "react";

import { actions } from "@core/actions";
import { useDataClassListStore } from "@core/store/data-class-store";
import { useDataBrandListStore } from "@core/store/data-brand-store";
import { useDataCollectionListStore } from "@core/store/data-collection-store";

const INIT_STATE_DATA_LIST = {
  data: [],
  success: false,
  fromAction: false,
};

const usePreloadDataProviders = () => {
  const [stateDataListClass, formStateDataListClass] = useActionState(
    actions.dashboard.getDataListClass,
    INIT_STATE_DATA_LIST
  );
  const [stateDataListBrand, formStateDataListBrand] = useActionState(
    actions.dashboard.getDataListBrand,
    INIT_STATE_DATA_LIST
  );

  const [stateDataListCollection, formStateDataListCollection] = useActionState(
    actions.dashboard.getDataListCollection,
    INIT_STATE_DATA_LIST
  );

  const {
    setDataClassList,
    setLoading: setLoadingDataClass,
    setErrorLoadData,
  } = useDataClassListStore();

  const {
    setDataBrandList,
    setLoading: setLoadingDataBrand,
    setErrorLoadData: setErrorLoadDataBrand,
  } = useDataBrandListStore();

  const {
    setDataCollectionList,
    setLoading: setLoadingDataCollection,
    setErrorLoadData: setErrorLoadDataCollection,
  } = useDataCollectionListStore();

  const getFormStateDataListClass = () => {
    formStateDataListClass();
  };

  useEffect(() => {
    startTransition(() => {
      setLoadingDataClass(true);
      return getFormStateDataListClass();
    });

    startTransition(() => {
      setLoadingDataBrand(true);
      return formStateDataListBrand();
    });

    startTransition(() => {
      setLoadingDataCollection(true);
      return formStateDataListCollection();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (stateDataListClass.fromAction === false) return;

    if (stateDataListClass.success) {
      setDataClassList(stateDataListClass.data);
    } else {
      setErrorLoadData("Error al cargar el listados de clases.");
    }
    setLoadingDataClass(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateDataListClass]);

  useEffect(() => {
    if (stateDataListBrand.fromAction === false) return;

    if (stateDataListBrand.success) {
      setDataBrandList(stateDataListBrand.data);
    } else {
      setErrorLoadDataBrand("Error al cargar el listados de marcas.");
    }
    setLoadingDataBrand(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateDataListBrand]);

  useEffect(() => {
    if (stateDataListCollection.fromAction === false) return;

    if (stateDataListCollection.success) {
      setDataCollectionList(stateDataListCollection.data);
    } else {
      setErrorLoadDataCollection("Error al cargar el listados de colecciones.");
    }
    setLoadingDataCollection(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateDataListCollection]);

  return {};
};

export default usePreloadDataProviders;
