import { useState, useEffect, useMemo } from 'react';
import { challengeResources, BUDGET_KB } from '../data/challengeResources';

export function useChallenge() {
    // On initialise directement avec les 3 ressources obligatoires
    const defaultRequired = challengeResources.filter(r => r.required).map(r => r.id);

    const [selectedIds, setSelectedIds] = useState(defaultRequired);
    const [visitorName, setVisitorName] = useState('');
    const [isVictory, setIsVictory] = useState(false);

    // Charge la progression depuis le LocalStorage
    useEffect(() => {
        const saved = localStorage.getItem('l1mb_challenge');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // On s'assure que les ressources requises sont TOUJOURS là
                const merged = Array.from(new Set([...defaultRequired, ...(parsed.selectedIds || [])]));
                setSelectedIds(merged);
                setVisitorName(parsed.visitorName || '');
                setIsVictory(parsed.isVictory || false);
            } catch (e) { console.error(e); }
        }
    }, []);

    // Sauvegarde à chaque changement
    useEffect(() => {
        localStorage.setItem('l1mb_challenge', JSON.stringify({ selectedIds, visitorName, isVictory }));
    }, [selectedIds, visitorName, isVictory]);

    // Calcule le poids total
    const totalWeight = useMemo(() => {
        return selectedIds.reduce((sum, id) => {
            const res = challengeResources.find((r) => r.id === id);
            return sum + (res ? res.weight : 0);
        }, 0);
    }, [selectedIds]);

    const remainingBudget = BUDGET_KB - totalWeight;
    const isOverBudget = totalWeight > BUDGET_KB;

    // Vérifie si toutes les ressources requises sont présentes
    const hasAllRequired = challengeResources
        .filter((r) => r.required)
        .every((r) => selectedIds.includes(r.id));

    const toggleResource = (id) => {
        setIsVictory(false);
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    const resetChallenge = () => {
        setSelectedIds(defaultRequired); // On remet les 3 de base
        setIsVictory(false);
    };

    const validateChallenge = () => {
        if (!isOverBudget && hasAllRequired && visitorName.trim().length > 0) {
            setIsVictory(true);
            return true;
        }
        return false;
    };

    const stats = {
        totalWeight,
        remainingBudget,
        optimizedCount: selectedIds.filter((id) => {
            const r = challengeResources.find((x) => x.id === id);
            return r && !r.required && r.weight < 50;
        }).length,
        avoidedDeps: challengeResources.filter((r) => !r.required && !selectedIds.includes(r.id) && r.weight > 50).length
    };

    return {
        selectedIds, visitorName, setVisitorName, isVictory,
        totalWeight, remainingBudget, isOverBudget, hasAllRequired,
        toggleResource, resetChallenge, validateChallenge, stats
    };
}