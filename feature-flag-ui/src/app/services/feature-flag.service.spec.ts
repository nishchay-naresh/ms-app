import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { FeatureFlagService } from './feature-flag.service';
import { environment } from '../../environments/environment';

describe('FeatureFlagService', () => {
  let service: FeatureFlagService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [FeatureFlagService, provideHttpClient(), provideHttpClientTesting()]
    });

    service = TestBed.inject(FeatureFlagService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('exposes the configured tenant ids and defaults to AA', () => {
    expect(service.getAvailableTenantIds()).toEqual(['base', 'AA', 'IFR']);
    expect(service.getSelectedTenantId()).toBe(environment.defaultFeatureFlagTenantId);
  });

  it('uses the selected tenant token in API headers', () => {
    service.setSelectedTenantId('IFR');

    service.getById('flag-1').subscribe();

    const request = httpTestingController.expectOne(
      `${environment.featureFlagApiBaseUrl}/get/flag-1`
    );

    expect(request.request.headers.get('x-session-token')).toBe(
      environment.featureFlagSessionTokens.IFR
    );

    request.flush({
      id: 1,
      flagKey: 'flag-1',
      flagValue: 'enabled',
      active: true
    });
  });
});

