const STORAGE_KEY = 'sfweb-client-tracker';

export interface StorageData {
  clients: any[];
  activityLog: any[];
  settings: {
    theme: 'light' | 'dark';
  };
}

export class StorageService {
  private static getData(): StorageData {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        return {
          clients: [],
          activityLog: [],
          settings: {
            theme: 'light'
          }
        };
      }
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return {
        clients: [],
        activityLog: [],
        settings: {
          theme: 'light'
        }
      };
    }
  }

  private static setData(data: StorageData): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  }

  static getClients(): any[] {
    return this.getData().clients;
  }

  static setClients(clients: any[]): void {
    const data = this.getData();
    data.clients = clients;
    this.setData(data);
  }

  static getActivityLog(): any[] {
    return this.getData().activityLog;
  }

  static setActivityLog(activityLog: any[]): void {
    const data = this.getData();
    data.activityLog = activityLog;
    this.setData(data);
  }

  static getSettings(): StorageData['settings'] {
    return this.getData().settings;
  }

  static setSettings(settings: StorageData['settings']): void {
    const data = this.getData();
    data.settings = settings;
    this.setData(data);
  }

  static clearAll(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  static exportData(): string {
    return JSON.stringify(this.getData(), null, 2);
  }

  static importData(jsonData: string, merge: boolean = false): void {
    try {
      const importedData = JSON.parse(jsonData);
      if (merge) {
        const currentData = this.getData();
        const mergedData = {
          clients: [...currentData.clients, ...importedData.clients],
          activityLog: [...currentData.activityLog, ...importedData.activityLog],
          settings: { ...currentData.settings, ...importedData.settings }
        };
        this.setData(mergedData);
      } else {
        this.setData(importedData);
      }
    } catch (error) {
      console.error('Error importing data:', error);
      throw new Error('Invalid JSON data');
    }
  }
}


