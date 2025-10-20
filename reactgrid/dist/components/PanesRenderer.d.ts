import { FC } from 'react';

interface PanesRendererProps {
    stickyTopRows: number;
    stickyBottomRows: number;
    stickyLeftColumns: number;
    stickyRightColumns: number;
}
declare const PanesRenderer: FC<PanesRendererProps>;
export default PanesRenderer;
