import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { CreateFeatureFlagRequest, FeatureFlag } from '../models/feature-flag';
import { environment, FeatureFlagTenantId } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FeatureFlagService {
  private selectedTenantId: FeatureFlagTenantId = environment.defaultFeatureFlagTenantId;

  constructor(private readonly http: HttpClient) {}

  getAvailableTenantIds(): FeatureFlagTenantId[] {
    return Object.keys(environment.featureFlagSessionTokens) as FeatureFlagTenantId[];
  }

  getSelectedTenantId(): FeatureFlagTenantId {
    return this.selectedTenantId;
  }

  setSelectedTenantId(tenantId: FeatureFlagTenantId): void {
    if (tenantId in environment.featureFlagSessionTokens) {
      this.selectedTenantId = tenantId;
    }
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'x-session-token': environment.featureFlagSessionTokens[this.selectedTenantId]
    });
  }

  getAll(): Observable<FeatureFlag[]> {
    return this.http
      .get<FeatureFlag[] | { data?: FeatureFlag[]; items?: FeatureFlag[]; content?: FeatureFlag[] }>(
        `${environment.featureFlagApiBaseUrl}/get-all`,
        { headers: this.getHeaders() }
      )
      .pipe(
        map((response) => {
          if (Array.isArray(response)) {
            return response;
          }
          return response.data ?? response.items ?? response.content ?? [];
        })
      );
  }

  getById(flagKey: string): Observable<FeatureFlag> {
    return this.http.get<FeatureFlag>(`${environment.featureFlagApiBaseUrl}/get/${flagKey}`, {
      headers: this.getHeaders()
    });
  }

  create(payload: CreateFeatureFlagRequest): Observable<FeatureFlag> {
    return this.http.post<FeatureFlag>(`${environment.featureFlagApiBaseUrl}/create`, payload, {
      headers: this.getHeaders()
    });
  }

  updateById(flagKey: string, payload: FeatureFlag): Observable<FeatureFlag> {
    return this.http.put<FeatureFlag>(`${environment.featureFlagApiBaseUrl}/update/${flagKey}`, payload, {
      headers: this.getHeaders()
    });
  }

  deleteById(flagKey: string): Observable<void> {
    return this.http.delete<void>(`${environment.featureFlagApiBaseUrl}/delete/${flagKey}`, {
      headers: this.getHeaders()
    });
  }
}

