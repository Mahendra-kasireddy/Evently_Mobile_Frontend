/**
 * @format
 *
 * The workspace's two rows into bigger screens: the invitation and the ideas
 * board. Each says where things stand in words, and each opens on a tap —
 * there are no buttons or chips on them.
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';

jest.mock('react-native-vector-icons/MaterialCommunityIcons', () => {
  const { Text } = require('react-native');
  return function MockIcon({ name }: { name: string }) {
    return <Text>{` icon:${name}`}</Text>;
  };
});

import {
  IdeasRow,
  InvitationRow,
} from '../src/modules/Workspace/sections/WorkspaceRows';
import type { IdeaDTO, InvitationDTO } from '../src/modules/Workspace/types';

function render(node: React.ReactElement) {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(node);
  });
  return tree;
}

function textOf(tree: ReactTestRenderer.ReactTestRenderer): string {
  const out: string[] = [];
  const walk = (n: any) => {
    if (n == null) return;
    if (typeof n === 'string') {
      if (!n.startsWith(' icon:')) out.push(n);
      return;
    }
    if (Array.isArray(n)) return n.forEach(walk);
    walk(n.children);
  };
  walk(tree.toJSON());
  return out.join(' ');
}

const invitation = (status: InvitationDTO['status']): InvitationDTO =>
  ({ id: 'inv1', status, details: { heroMediaType: '' } } as InvitationDTO);

const idea = (over: Partial<IdeaDTO> = {}): IdeaDTO =>
  ({
    id: 'i1',
    authorRole: 'organizer',
    authorName: 'MAHENDRA EVENTS',
    type: 'idea',
    text: 'Marigold and white for the stage.',
    images: [],
    confidential: false,
    reply: null,
    approval: 'none',
    approvalLabel: '',
    createdAt: new Date().toISOString(),
    ...over,
  } as IdeaDTO);

describe('InvitationRow', () => {
  it('reads as a step under way before the organizer shares it', () => {
    const t = textOf(
      render(
        <InvitationRow
          invitation={null}
          guests={null}
          organizerName="Sreeja"
          onPress={() => {}}
        />,
      ),
    );
    expect(t).toContain('Being designed');
    expect(t).toContain('Sreeja is crafting it');
  });

  it('asks for a review once it has been shared', () => {
    const t = textOf(
      render(
        <InvitationRow
          invitation={invitation('sent')}
          guests={null}
          organizerName="Sreeja"
          onPress={() => {}}
        />,
      ),
    );
    expect(t).toContain('Ready for your review');
  });

  it('says how far an approved invitation has reached', () => {
    const t = textOf(
      render(
        <InvitationRow
          invitation={invitation('approved')}
          guests={{ total: 10, sent: 6, viewed: 4 }}
          organizerName="Sreeja"
          onPress={() => {}}
        />,
      ),
    );
    expect(t).toContain('Approved & live');
    expect(t).toContain('Sent to 6 of 10');
  });

  it('opens on a tap of the whole row', () => {
    const onPress = jest.fn();
    const tree = render(
      <InvitationRow
        invitation={null}
        guests={null}
        organizerName={null}
        onPress={onPress}
      />,
    );
    ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'workspace-invitation' }).props.onPress();
    });
    expect(onPress).toHaveBeenCalled();
  });
});

describe('IdeasRow', () => {
  it('says what the board is for rather than reporting zeros', () => {
    const t = textOf(
      render(
        <IdeasRow
          counts={null}
          latest={null}
          organizerName={null}
          onPress={() => {}}
        />,
      ),
    );
    expect(t).toContain('Share themes, surprises and photos you love.');
  });

  it('says "1 idea", not "1 ideas"', () => {
    const t = textOf(
      render(
        <IdeasRow
          counts={{ shared: 1, planned: 0, awaitingApproval: 0 }}
          latest={null}
          organizerName={null}
          onPress={() => {}}
        />,
      ),
    );
    expect(t).toContain('1 idea shared');
  });

  it('flags what is waiting on the customer and shows the newest post', () => {
    const t = textOf(
      render(
        <IdeasRow
          counts={{ shared: 3, planned: 2, awaitingApproval: 1 }}
          latest={idea()}
          organizerName="MAHENDRA EVENTS"
          onPress={() => {}}
        />,
      ),
    );
    expect(t).toContain('1 awaiting your approval');
    expect(t).toContain('MAHENDRA EVENTS: Marigold and white for the stage.');
  });
});
