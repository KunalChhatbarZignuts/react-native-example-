// src/apis/productApis.ts

import apiClient from "../api_client";
import { ENDPOINTS } from "../endpoints";
import { ProductListResponse } from "./models/product_model";

export const getProductListApi = (): Promise<ProductListResponse> => {
    return apiClient.get(ENDPOINTS.PRODUCTS.GETALLPRODUCTS);
};
