import axios from "axios";
import { getMockData } from "./allocation-mock";

const baseURL = import.meta.env.VITE_BASE_API_URL || "/model";

const client = axios.create({ baseURL });

const USE_MOCK_DATA =
  (import.meta.env.VITE_REACT_APP_USE_MOCK_DATA as string | undefined) === "true" ||
  (import.meta.env.REACT_APP_USE_MOCK_DATA as string | undefined) === "true";

if (USE_MOCK_DATA) {
  client.interceptors.request.use((config) => {
    const url = config.url || "";
    let data: any = null;

    if (url.includes("/allocation/compute")) {
      const aggregate = config.params?.aggregate || "namespace";
      data = getMockData(aggregate);
    } else if (url.includes("/cloudCost/view/table")) {
      data = {
        data: [
          {
            provider: "AWS",
            providerId: "aws-1",
            cost: 1500.50,
            cpuCost: 800.00,
            ramCost: 400.00,
            storageCost: 300.50
          },
          {
            provider: "GCP",
            providerId: "gcp-1",
            cost: 850.75,
            cpuCost: 400.00,
            ramCost: 250.00,
            storageCost: 200.75
          }
        ]
      };
    } else if (url.includes("/cloudCost/view/totals")) {
      data = {
        data: {
          combined: {
            cost: 2351.25,
            cpuCost: 1200.00,
            ramCost: 650.00,
            storageCost: 501.25
          }
        }
      };
    } else if (url.includes("/cloudCost/view/graph")) {
      data = {
        data: [
          { time: "2026-05-20T00:00:00Z", cost: 320.00 },
          { time: "2026-05-21T00:00:00Z", cost: 340.00 },
          { time: "2026-05-22T00:00:00Z", cost: 310.00 },
          { time: "2026-05-23T00:00:00Z", cost: 350.00 },
          { time: "2026-05-24T00:00:00Z", cost: 330.00 },
          { time: "2026-05-25T00:00:00Z", cost: 360.00 },
          { time: "2026-05-26T00:00:00Z", cost: 351.25 }
        ]
      };
    } else if (url.includes("/cloudCost/status")) {
      data = {
        data: {
          status: "Healthy",
          connection: true
        }
      };
    } else if (url.includes("/cloudCost")) {
      data = { data: [] };
    } else if (url.includes("/assets")) {
      data = {
        data: {
          "node-1": {
            type: "Node",
            totalCost: 120.00,
            properties: {
              provider: "AWS",
              cluster: "prod",
              category: "compute"
            },
            cpuCores: 4,
            ramBytes: 17179869184,
            cpuCoreHours: 24,
            cpuCost: 80.00,
            ramCost: 40.00,
            end: "2026-05-26T00:00:00Z"
          }
        }
      };
    }

    if (data !== null) {
      config.adapter = () => {
        return Promise.resolve({
          data,
          status: 200,
          statusText: "OK",
          headers: {},
          config,
        });
      };
    }

    return config;
  });
}

export default client;
