import styled from "styled-components";

const PageContainer = styled.div`
 
    display: flex;
    gap: ${({ theme }) => theme.spacing.lg};

    @media screen and (max-width: 768px) {
        flex-direction: column;
        gap: ${({ theme }) => theme.spacing.md};
        padding: ${({ theme }) => theme.spacing.md};
    }
`


export default function Page({ children }: { children: React.ReactNode }) {
    return (
        <PageContainer>
            {children}
        </PageContainer>
    );
}