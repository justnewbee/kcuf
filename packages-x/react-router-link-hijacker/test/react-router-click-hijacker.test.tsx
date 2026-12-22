/**
 * @vitest-environment jsdom
 */
import {
  ReactElement
} from 'react';
import {
  MemoryRouter,
  useLocation,
  useNavigate
} from 'react-router';
import {
  afterEach,
  describe,
  expect,
  test
} from 'vitest';

import {
  cleanup,
  render,
  screen
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import ReactRouterClickHijacker from '../src';
import {
  DATA_ROUTE_PATH,
  DATA_ROUTE_REPLACE
} from '../src/const';

afterEach(cleanup);

function PathDisplay(): ReactElement {
  const location = useLocation();
  
  return <div data-testid="path">{`${location.pathname}${location.search}${location.hash}`}</div>;
}

function BackButton(): ReactElement {
  const navigate = useNavigate();
  
  return <button onClick={() => navigate(-1)}>back</button>;
}

function getPath(): string | null {
  return screen.getByTestId('path').textContent;
}

describe('ReactRouterClickHijacker', () => {
  test('navigates when clicking an anchor with a relative href', async () => {
    render(<MemoryRouter initialEntries={[
      '/'
    ]}>
      <PathDisplay />
      <a href="/foo?a=1#b">foo</a>
      <ReactRouterClickHijacker />
    </MemoryRouter>);
    
    await userEvent.click(screen.getByText('foo'));
    
    expect(getPath()).toBe('/foo?a=1#b');
  });
  
  test('navigates when clicking an element with `data-route-path`, including from its descendants', async () => {
    render(<MemoryRouter initialEntries={[
      '/'
    ]}>
      <PathDisplay />
      <div {...{
        [DATA_ROUTE_PATH]: '/bar'
      }}>
        <span>inner</span>
      </div>
      <ReactRouterClickHijacker />
    </MemoryRouter>);
    
    await userEvent.click(screen.getByText('inner'));
    
    expect(getPath()).toBe('/bar');
  });
  
  test('skips elements matched by the `ignore` prop', async () => {
    render(<MemoryRouter initialEntries={[
      '/'
    ]}>
      <PathDisplay />
      <div data-keep {...{
        [DATA_ROUTE_PATH]: '/ignored'
      }}>
        ignored
      </div>
      <ReactRouterClickHijacker ignore={(el): boolean => el.hasAttribute('data-keep')} />
    </MemoryRouter>);
    
    await userEvent.click(screen.getByText('ignored'));
    
    expect(getPath()).toBe('/');
  });
  
  test('does not push a duplicate entry when navigating to the current location', async () => {
    render(<MemoryRouter initialEntries={[
      '/'
    ]}>
      <PathDisplay />
      <BackButton />
      <div {...{
        [DATA_ROUTE_PATH]: '/a'
      }}>
        to-a
      </div>
      <ReactRouterClickHijacker />
    </MemoryRouter>);
    
    await userEvent.click(screen.getByText('to-a'));
    await userEvent.click(screen.getByText('to-a'));
    
    expect(getPath()).toBe('/a');
    
    await userEvent.click(screen.getByText('back'));
    
    expect(getPath()).toBe('/');
  });
  
  test('replaces the current entry with `data-route-replace`', async () => {
    render(<MemoryRouter initialEntries={[
      '/'
    ]}>
      <PathDisplay />
      <BackButton />
      <div {...{
        [DATA_ROUTE_PATH]: '/a'
      }}>
        to-a
      </div>
      <div {...{
        [DATA_ROUTE_PATH]: '/b',
        [DATA_ROUTE_REPLACE]: ''
      }}>
        to-b-replace
      </div>
      <ReactRouterClickHijacker />
    </MemoryRouter>);
    
    await userEvent.click(screen.getByText('to-a'));
    await userEvent.click(screen.getByText('to-b-replace'));
    
    expect(getPath()).toBe('/b');
    
    await userEvent.click(screen.getByText('back'));
    
    expect(getPath()).toBe('/');
  });
  
  test('stops hijacking after unmount', async () => {
    function Harness({
      withHijacker
    }: {
      withHijacker: boolean;
    }): ReactElement {
      return <MemoryRouter initialEntries={[
        '/'
      ]}>
        <PathDisplay />
        <div {...{
          [DATA_ROUTE_PATH]: '/gone'
        }}>
          gone
        </div>
        {withHijacker ? <ReactRouterClickHijacker /> : null}
      </MemoryRouter>;
    }
    
    const {
      rerender
    } = render(<Harness withHijacker />);
    
    rerender(<Harness withHijacker={false} />);
    
    await userEvent.click(screen.getByText('gone'));
    
    expect(getPath()).toBe('/');
  });
});
