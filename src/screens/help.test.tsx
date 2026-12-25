import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { Alert, Linking } from 'react-native';

import HelpScreen from '@/app/(tabs)/settings/help';
import { PRIVACY_POLICY_URL } from '@/src/links';

// jest-expo's stand-in config has no version, so give it one that appears nowhere in the code.
jest.mock('expo-constants', () => ({
  __esModule: true,
  default: { expoConfig: { version: '9.8.7' } },
}));
jest.mock('expo-router', () => ({ useRouter: () => ({ back: jest.fn() }) }));

// Lives outside app/ because Expo Router treats every file in app/ as a screen.
describe('Help & About', () => {
  afterEach(() => jest.restoreAllMocks());

  it('shows the version from the app config', async () => {
    await render(<HelpScreen />);
    expect(screen.getByTestId('app-version')).toHaveTextContent('9.8.7');
  });

  it('opens the privacy policy', async () => {
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    await render(<HelpScreen />);
    await fireEvent.press(screen.getByRole('link', { name: 'Privacy policy' }));
    expect(open).toHaveBeenCalledWith(PRIVACY_POLICY_URL);
  });

  it('shows the address when the phone cannot open it', async () => {
    jest.spyOn(Linking, 'openURL').mockRejectedValue(new Error('no browser'));
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    await render(<HelpScreen />);
    await fireEvent.press(screen.getByRole('link', { name: 'Privacy policy' }));
    await waitFor(() =>
      expect(alert).toHaveBeenCalledWith(
        expect.any(String),
        expect.stringContaining(PRIVACY_POLICY_URL),
      ),
    );
  });
});
